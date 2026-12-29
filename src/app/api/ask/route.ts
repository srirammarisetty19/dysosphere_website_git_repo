// ============================================================================
// Public Marketing AI Copilot API: POST /api/ask
// Strictly read-only & isolated from private SphereX user sessions/tools/NAS.
// Provider priority:
//   1. Local Ollama on server (PUBLIC_ASK_LLM_URL, default 127.0.0.1:11434)
//   2. Optional Gemini / OpenAI key if configured in .env.local
//   3. Zero-downtime grounded fallback (never errors out when Ollama is offline)
// ============================================================================

import { NextRequest } from "next/server";
import {
  ASK_SYSTEM_PROMPT,
  analyzeQuery,
  buildFallbackReply,
  type QueryAnalysis,
} from "@/lib/marketing-kb";

export const runtime = "nodejs";

type ChatTurn = { role: "user" | "assistant"; text: string };

// Simple in-memory per-IP rate limiter & concurrency guard for public traffic
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 15;
const MAX_CONCURRENT_LLM = 4;
const rateBucket = new Map<string, number[]>();
let activeLlmStreams = 0;

// Cached auto-detected Ollama model tag (5-minute TTL)
let cachedOllamaModel: { name: string | null; at: number } = { name: null, at: 0 };

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "local";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (rateBucket.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (hits.length >= RATE_LIMIT_MAX) {
    rateBucket.set(ip, hits);
    return true;
  }
  hits.push(now);
  rateBucket.set(ip, hits);
  if (rateBucket.size > 500) {
    for (const [k, v] of rateBucket.entries()) {
      if (v.every((t) => now - t >= RATE_WINDOW_MS)) rateBucket.delete(k);
    }
  }
  return false;
}

function deriveOllamaTagsUrl(chatUrl: string): string {
  try {
    const u = new URL(chatUrl);
    return `${u.origin}/api/tags`;
  } catch {
    return "http://127.0.0.1:11434/api/tags";
  }
}

async function resolveOllamaModel(chatUrl: string): Promise<string | null> {
  const explicit = process.env.PUBLIC_ASK_MODEL?.trim();
  if (explicit) return explicit;
  if (Date.now() - cachedOllamaModel.at < 300_000) return cachedOllamaModel.name;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1500);
    const res = await fetch(deriveOllamaTagsUrl(chatUrl), { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) {
      cachedOllamaModel = { name: null, at: Date.now() };
      return null;
    }
    const json = (await res.json()) as { models?: { name?: string }[] };
    const names = (json.models || []).map((m) => m.name || "").filter(Boolean);
    // Filter out embedding/reranker models; prefer fast chat models (qwen, gemma, llama, mistral)
    const chatModels = names.filter((n) => !/(embed|bge|minilm|rerank|nomic|mxbai)/i.test(n));
    const preferred =
      chatModels.find((n) => /(qwen2\.5|qwen3|gemma3|gemma2|llama3|mistral).*(3b|4b|7b|8b|9b|12b|14b)/i.test(n)) ||
      chatModels.find((n) => /(qwen|gemma|llama|mistral)/i.test(n)) ||
      chatModels[0] ||
      null;
    cachedOllamaModel = { name: preferred, at: Date.now() };
    return preferred;
  } catch {
    cachedOllamaModel = { name: null, at: Date.now() };
    return null;
  }
}

function encodeSse(payload: unknown): Uint8Array {
  return new TextEncoder().encode(`data: ${JSON.stringify(payload)}\n\n`);
}

function streamFallback(text: string, analysis: QueryAnalysis) {
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const words = text.split(/(\s+)/);
      for (let i = 0; i < words.length; i += 4) {
        controller.enqueue(encodeSse({ type: "delta", text: words.slice(i, i + 4).join("") }));
        await new Promise((r) => setTimeout(r, 14));
      }
      controller.enqueue(
        encodeSse({
          type: "meta",
          engine: "grounded",
          card: analysis.card,
          citations: analysis.citations,
          followUps: analysis.followUps,
        }),
      );
      controller.enqueue(encodeSse({ type: "done" }));
      controller.close();
    },
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}

async function tryOpenAiCompatibleStream(
  url: string,
  model: string,
  apiKey: string | undefined,
  messages: { role: "system" | "user" | "assistant"; content: string }[],
  engineLabel: "spherex-ollama" | "cloud-llm",
  analysis: QueryAnalysis,
  timeoutMs: number,
): Promise<Response | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
      },
      body: JSON.stringify({
        model,
        messages,
        stream: true,
        temperature: 0.2,
        max_tokens: 340,
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok || !res.body) return null;

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    activeLlmStreams++;

    const stream = new ReadableStream<Uint8Array>({
      async start(out) {
        let buffer = "";
        let fullText = "";
        let pendingOut = "";
        let emittedAny = false;
        const KEEP = "[HANDOFF]".length - 1;
        const flushSafe = (final: boolean) => {
          if (!pendingOut) return;
          if (final) {
            const clean = pendingOut.replace(/\[HANDOFF\]/g, "").trimEnd();
            pendingOut = "";
            if (clean) {
              emittedAny = true;
              out.enqueue(encodeSse({ type: "delta", text: clean }));
            }
            return;
          }
          const stripped = pendingOut.replace(/\[HANDOFF\]/g, "");
          if (stripped.length > KEEP) {
            const emit = stripped.slice(0, stripped.length - KEEP);
            pendingOut = stripped.slice(stripped.length - KEEP);
            if (emit) {
              emittedAny = true;
              out.enqueue(encodeSse({ type: "delta", text: emit }));
            }
          } else {
            pendingOut = stripped;
          }
        };
        try {
          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() || "";

            for (const raw of lines) {
              const line = raw.trim();
              if (!line.startsWith("data:")) continue;
              const dataStr = line.slice(5).trim();
              if (dataStr === "[DONE]") continue;
              try {
                const parsed = JSON.parse(dataStr) as {
                  choices?: { delta?: { content?: string } }[];
                };
                const chunk = parsed.choices?.[0]?.delta?.content;
                if (chunk) {
                  fullText += chunk;
                  pendingOut += chunk;
                  flushSafe(false);
                }
              } catch {
                /* ignore malformed SSE chunk */
              }
            }
          }
          flushSafe(true);

          if (!emittedAny) {
            const fb = buildFallbackReply(messages[messages.length - 1]?.content || "", analysis);
            out.enqueue(encodeSse({ type: "delta", text: fb }));
          }

          const triggeredHandoff = fullText.includes("[HANDOFF]");
          const finalCard = triggeredHandoff
            ? { kind: "handoff" as const, reason: "A founder can confirm this detail within one business day." }
            : analysis.card;

          out.enqueue(
            encodeSse({
              type: "meta",
              engine: engineLabel,
              model,
              card: finalCard,
              citations: analysis.citations,
              followUps: analysis.followUps,
            }),
          );
          out.enqueue(encodeSse({ type: "done" }));
          out.close();
        } catch {
          if (!emittedAny) {
            const fb = buildFallbackReply(messages[messages.length - 1]?.content || "", analysis);
            out.enqueue(encodeSse({ type: "delta", text: fb }));
          }
          out.enqueue(
            encodeSse({
              type: "meta",
              engine: "grounded",
              card: analysis.card,
              citations: analysis.citations,
              followUps: analysis.followUps,
            }),
          );
          out.enqueue(encodeSse({ type: "done" }));
          out.close();
        } finally {
          activeLlmStreams = Math.max(0, activeLlmStreams - 1);
          reader.releaseLock();
        }
      },
      cancel() {
        reader.cancel().catch(() => {});
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
      },
    });
  } catch {
    clearTimeout(timer);
    return null;
  }
}

async function tryGeminiStream(
  apiKey: string,
  messages: { role: "system" | "user" | "assistant"; content: string }[],
  analysis: QueryAnalysis,
): Promise<Response | null> {
  const model = process.env.GEMINI_ASK_MODEL?.trim() || "gemini-2.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse&key=${encodeURIComponent(apiKey)}`;

  const contents = messages
    .filter((m) => m.role !== "system")
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10_000);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: ASK_SYSTEM_PROMPT }] },
        contents,
        generationConfig: { temperature: 0.2, maxOutputTokens: 340 },
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok || !res.body) return null;

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    activeLlmStreams++;

    const stream = new ReadableStream<Uint8Array>({
      async start(out) {
        let buffer = "";
        let fullText = "";
        let pendingOut = "";
        let emittedAny = false;
        const KEEP = "[HANDOFF]".length - 1;
        const flushSafe = (final: boolean) => {
          if (!pendingOut) return;
          if (final) {
            const clean = pendingOut.replace(/\[HANDOFF\]/g, "").trimEnd();
            pendingOut = "";
            if (clean) {
              emittedAny = true;
              out.enqueue(encodeSse({ type: "delta", text: clean }));
            }
            return;
          }
          const stripped = pendingOut.replace(/\[HANDOFF\]/g, "");
          if (stripped.length > KEEP) {
            const emit = stripped.slice(0, stripped.length - KEEP);
            pendingOut = stripped.slice(stripped.length - KEEP);
            if (emit) {
              emittedAny = true;
              out.enqueue(encodeSse({ type: "delta", text: emit }));
            }
          } else {
            pendingOut = stripped;
          }
        };
        try {
          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() || "";
            for (const raw of lines) {
              const line = raw.trim();
              if (!line.startsWith("data:")) continue;
              try {
                const parsed = JSON.parse(line.slice(5).trim()) as {
                  candidates?: { content?: { parts?: { text?: string }[] } }[];
                };
                const chunk = parsed.candidates?.[0]?.content?.parts?.[0]?.text;
                if (chunk) {
                  fullText += chunk;
                  pendingOut += chunk;
                  flushSafe(false);
                }
              } catch {
                /* ignore malformed SSE chunk */
              }
            }
          }
          flushSafe(true);
          if (!emittedAny) {
            const fb = buildFallbackReply(messages[messages.length - 1]?.content || "", analysis);
            out.enqueue(encodeSse({ type: "delta", text: fb }));
          }
          const triggeredHandoff = fullText.includes("[HANDOFF]");
          out.enqueue(
            encodeSse({
              type: "meta",
              engine: "cloud-llm",
              model,
              card: triggeredHandoff
                ? { kind: "handoff", reason: "A founder can confirm this detail within one business day." }
                : analysis.card,
              citations: analysis.citations,
              followUps: analysis.followUps,
            }),
          );
          out.enqueue(encodeSse({ type: "done" }));
          out.close();
        } catch {
          if (!emittedAny) {
            const fb = buildFallbackReply(messages[messages.length - 1]?.content || "", analysis);
            out.enqueue(encodeSse({ type: "delta", text: fb }));
          }
          out.enqueue(
            encodeSse({
              type: "meta",
              engine: "grounded",
              card: analysis.card,
              citations: analysis.citations,
              followUps: analysis.followUps,
            }),
          );
          out.enqueue(encodeSse({ type: "done" }));
          out.close();
        } finally {
          activeLlmStreams = Math.max(0, activeLlmStreams - 1);
          reader.releaseLock();
        }
      },
      cancel() {
        reader.cancel().catch(() => {});
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
      },
    });
  } catch {
    clearTimeout(timer);
    return null;
  }
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return new Response(JSON.stringify({ error: "Too many requests. Please wait a minute and try again." }), {
      status: 429,
      headers: { "Content-Type": "application/json" },
    });
  }

  let body: { message?: unknown; history?: unknown; page?: unknown };
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid request body." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const message = typeof body.message === "string" ? body.message.trim().slice(0, 500) : "";
  if (!message) {
    return new Response(JSON.stringify({ error: "Message is required." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const rawHistory = Array.isArray(body.history) ? (body.history as ChatTurn[]) : [];
  const cleanHistory = rawHistory
    .filter((m) => (m?.role === "user" || m?.role === "assistant") && typeof m?.text === "string")
    .slice(-8)
    .map((m) => ({ role: m.role, content: m.text.trim().slice(0, 600) }));

  const pagePath = typeof body.page === "string" ? body.page.slice(0, 80) : "/";
  const analysis = analyzeQuery(
    message,
    cleanHistory.map((m) => ({ role: m.role, text: m.content })),
  );

  // Guard 1: Block jailbreaks & obvious off-topic abuse before touching your GPU/tokens
  if (analysis.category === "jailbreak" || analysis.category === "off_topic") {
    return streamFallback(buildFallbackReply(message, analysis), analysis);
  }

  // Guard 2: Respect Ollama concurrency cap on public traffic
  if (activeLlmStreams < MAX_CONCURRENT_LLM) {
    const systemWithPage = `${ASK_SYSTEM_PROMPT}\n\n[CURRENT PAGE VISITOR IS VIEWING]: ${pagePath}`;
    const llmMessages: { role: "system" | "user" | "assistant"; content: string }[] = [
      { role: "system", content: systemWithPage },
      ...cleanHistory,
      { role: "user", content: message },
    ];

    // Priority 1: Local Ollama on server (default http://127.0.0.1:11434/v1/chat/completions)
    const ollamaUrl = process.env.PUBLIC_ASK_LLM_URL?.trim() || "http://127.0.0.1:11434/v1/chat/completions";
    const ollamaModel = await resolveOllamaModel(ollamaUrl);
    if (ollamaModel) {
      const ollamaRes = await tryOpenAiCompatibleStream(
        ollamaUrl,
        ollamaModel,
        process.env.PUBLIC_ASK_API_KEY?.trim(),
        llmMessages,
        "spherex-ollama",
        analysis,
        12_000,
      );
      if (ollamaRes) return ollamaRes;
    }

    // Priority 2: Optional Gemini API key if configured
    const geminiKey = process.env.GEMINI_API_KEY?.trim();
    if (geminiKey) {
      const geminiRes = await tryGeminiStream(geminiKey, llmMessages, analysis);
      if (geminiRes) return geminiRes;
    }

    // Priority 3: Optional OpenAI API key if configured
    const openaiKey = process.env.OPENAI_API_KEY?.trim();
    if (openaiKey) {
      const openaiModel = process.env.OPENAI_ASK_MODEL?.trim() || "gpt-4o-mini";
      const openaiRes = await tryOpenAiCompatibleStream(
        "https://api.openai.com/v1/chat/completions",
        openaiModel,
        openaiKey,
        llmMessages,
        "cloud-llm",
        analysis,
        10_000,
      );
      if (openaiRes) return openaiRes;
    }
  }

  // Priority 4: Zero-downtime grounded local fallback
  return streamFallback(buildFallbackReply(message, analysis), analysis);
}

