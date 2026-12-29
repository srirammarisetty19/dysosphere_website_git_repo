"use client";

// ============================================================================
// Element 6: Modern Slide-Over "Ask DysoSphere" AI Copilot (⌘K / Ctrl+K).
// Streams live grounded replies from /api/ask (local Ollama -> optional cloud
// -> zero-downtime fallback), renders rich interactive cards (stack sizer,
// pricing snapshot, workflows, DPDP safeguards, inline founder handoff with
// full chat transcript), clickable section citations, and page-aware prompts.
// ============================================================================

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Cpu,
  IndianRupee,
  Loader2,
  Lock,
  MessageSquare,
  RotateCcw,
  Send,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import type { Citation, RichCard } from "@/lib/marketing-kb";
import { BOOK_DEMO_URL, CONTACT_EMAIL, GET_STARTED_HREF } from "./site";

type Message = {
  id: string;
  role: "assistant" | "user";
  text: string;
  streaming?: boolean;
  card?: RichCard | null;
  citations?: Citation[];
  followUps?: string[];
};

type EngineMode = "idle" | "spherex-ollama" | "cloud-llm" | "grounded";

function getPageStarters(pathname: string): string[] {
  if (pathname.startsWith("/security")) {
    return [
      "Explain India DPDP Sec. 8(1) readiness",
      "Does it really work internet OFF?",
      "What happens to data if we exit a pilot?",
      "Talk to a founder about security",
    ];
  }
  if (pathname.startsWith("/get-started")) {
    return [
      "Can it run on our Mac Studio / RTX?",
      "Monthly EMI vs Own Outright (₹4.95L)?",
      "Size a stack for 25 people",
      "What's the 30-day pilot catch?",
    ];
  }
  if (pathname.startsWith("/about")) {
    return [
      "Software + Harness vs Full Stack?",
      "How do custom AI (ML) models work?",
      "Pricing & 30-day refundable pilot",
      "Talk to a founder",
    ];
  }
  return [
    "Size a stack for 25 people",
    "Software vs Full Stack pricing?",
    "How do custom AI (ML) models work?",
    "What's the 30-day pilot catch?",
  ];
}

function makeWelcomeMessage(pathname: string): Message {
  return {
    id: "welcome",
    role: "assistant",
    text: "Ask anything about SphereX workflows, custom AI (ML) models, India pricing, offline security, or tell me your team size for an instant stack estimate.",
    followUps: getPageStarters(pathname),
  };
}

function HandoffCard({
  reason,
  transcript,
  onCloseDrawer,
}: {
  reason: string;
  transcript: string;
  onCloseDrawer: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErr("Enter your name and a valid work email.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stage: "initial",
          path: "Ask DysoSphere Copilot Handoff",
          name: name.trim(),
          email: email.trim(),
          useCases: "Copilot conversation handoff",
          goalNote: transcript,
        }),
      });
      if (res.ok) {
        setSent(true);
      } else {
        setErr(`Could not send right now. Email ${CONTACT_EMAIL} or book a demo below.`);
      }
    } catch {
      setErr(`Could not send right now. Email ${CONTACT_EMAIL} or book a demo below.`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mk-ask-card mk-ask-card-handoff">
      <div className="mk-ask-card-head">
        <UserRound size={14} aria-hidden="true" />
        <strong>Send this chat to a founder</strong>
      </div>
      <p className="mk-ask-card-sub">{reason} Full conversation is attached automatically.</p>

      {sent ? (
        <div className="mk-ask-handoff-ok" role="status">
          <CheckCircle2 size={15} aria-hidden="true" />
          <span>Sent with your chat history. A founder will reply within one business day.</span>
        </div>
      ) : (
        <form className="mk-ask-handoff-form" onSubmit={submit} noValidate>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-label="Your name"
          />
          <input
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Work email"
          />
          {err && <span className="mk-ask-handoff-err">{err}</span>}
          <div className="mk-ask-card-actions">
            <button type="submit" className="mk-btn mk-btn-primary mk-btn-sm" disabled={busy}>
              {busy ? <Loader2 size={14} className="animate-spin" /> : "Send to founders"}
            </button>
            <a
              href={BOOK_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mk-btn mk-btn-secondary mk-btn-sm"
              onClick={onCloseDrawer}
            >
              <Calendar size={13} /> Book 30-min demo
            </a>
          </div>
        </form>
      )}
    </div>
  );
}

function MessageCard({
  card,
  transcript,
  onCloseDrawer,
}: {
  card: RichCard;
  transcript: string;
  onCloseDrawer: () => void;
}) {
  if (card.kind === "handoff") {
    return <HandoffCard reason={card.reason} transcript={transcript} onCloseDrawer={onCloseDrawer} />;
  }

  if (card.kind === "sizer") {
    return (
      <div className="mk-ask-card mk-ask-card-sizer">
        <div className="mk-ask-card-head">
          <Cpu size={14} aria-hidden="true" />
          <strong>
            {card.teamSize}-person {card.industryLabel} estimate
          </strong>
        </div>
        <div className="mk-ask-card-grid">
          <div>
            <span className="mk-mono">3-yr cloud AI est.</span>
            <strong className="mk-roi-val-bad">{card.cloudThreeYear}</strong>
          </div>
          <div>
            <span className="mk-mono">DysoSphere tokens</span>
            <strong className="mk-roi-val-good">₹0</strong>
          </div>
        </div>
        <div className="mk-ask-card-rec">
          <span>Recommended:</span>
          <strong>{card.recommendedTitle}</strong>
          <em className="mk-mono">
            {card.recommendedPrice} · {card.pilotPrice}
          </em>
        </div>
        <div className="mk-ask-card-actions">
          <Link href={card.ctaHref} className="mk-btn mk-btn-primary mk-btn-sm" onClick={onCloseDrawer}>
            Scope this setup <ArrowRight size={13} />
          </Link>
          <a
            href={BOOK_DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mk-btn mk-btn-secondary mk-btn-sm"
          >
            Book demo
          </a>
        </div>
      </div>
    );
  }

  if (card.kind === "pricing") {
    return (
      <div className="mk-ask-card">
        <div className="mk-ask-card-head">
          <IndianRupee size={14} aria-hidden="true" />
          <strong>India pricing snapshot (+ 18% GST ITC)</strong>
        </div>
        <div className="mk-ask-price-rows mk-mono">
          <div>
            <span>30-day pilot</span>
            <strong>₹25K (your server) · ₹50K (box)</strong>
          </div>
          <div>
            <span>Software + Harness</span>
            <strong>From ₹19.5K/mo · ₹1.95L/yr</strong>
          </div>
          <div>
            <span>Full Stack</span>
            <strong>From ₹39K/mo · ₹4.95L CapEx</strong>
          </div>
        </div>
        <div className="mk-ask-card-actions">
          <Link href="/#pricing" className="mk-btn mk-btn-secondary mk-btn-sm" onClick={onCloseDrawer}>
            Open pricing &amp; toggle
          </Link>
          <Link href={`${GET_STARTED_HREF}?plan=pilot`} className="mk-btn mk-btn-primary mk-btn-sm" onClick={onCloseDrawer}>
            Start pilot <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    );
  }

  if (card.kind === "workflows") {
    return (
      <div className="mk-ask-card">
        <div className="mk-ask-card-head">
          <Cpu size={14} aria-hidden="true" />
          <strong>6 multi-step office workflows</strong>
        </div>
        <div className="mk-ask-mini-tags mk-mono">
          <span>Contract redlines</span>
          <span>Invoice &amp; Tally 3-way</span>
          <span>WhatsApp triage</span>
          <span>8 AM ops briefs</span>
          <span>Custom AI (ML)</span>
          <span>1-click approvals</span>
        </div>
        <div className="mk-ask-card-actions">
          <Link href="/#use-cases" className="mk-btn mk-btn-secondary mk-btn-sm" onClick={onCloseDrawer}>
            Inspect live workflows <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mk-ask-card">
      <div className="mk-ask-card-head">
        <ShieldCheck size={14} aria-hidden="true" />
        <strong>On-premise safeguards (DPDP &amp; HIPAA)</strong>
      </div>
      <div className="mk-ask-mini-tags mk-mono">
        <span>0 bytes to cloud AI</span>
        <span>AES-256 vault</span>
        <span>Dept RBAC</span>
        <span>Air-gap capable</span>
      </div>
      <div className="mk-ask-card-actions">
        <Link href="/security" className="mk-btn mk-btn-secondary mk-btn-sm" onClick={onCloseDrawer}>
          Security architecture
        </Link>
        <a
          href={BOOK_DEMO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mk-btn mk-btn-primary mk-btn-sm"
        >
          Book offline demo
        </a>
      </div>
    </div>
  );
}

export function AskAssistant() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [engine, setEngine] = useState<EngineMode>("idle");
  const [messages, setMessages] = useState<Message[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const displayMessages = messages.length === 0 ? [makeWelcomeMessage(pathname)] : messages;

  // Auto-scroll conversation as tokens stream
  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  // Focus input on open (desktop) & lock body scroll on mobile sheet
  useEffect(() => {
    if (!open) return;
    const isNarrow = window.innerWidth <= 640;
    const prevOverflow = document.body.style.overflow;
    if (isNarrow) {
      document.body.style.overflow = "hidden";
    } else {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
    return () => {
      if (isNarrow) document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  // Global ⌘K / Ctrl+K shortcut + Escape close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
        return;
      }
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const resetChat = useCallback(() => {
    abortRef.current?.abort();
    setBusy(false);
    setEngine("idle");
    setMessages([]);
  }, []);

  const buildTranscript = useCallback((msgs: Message[]) => {
    return msgs
      .filter((m) => m.id !== "welcome" && m.text.trim())
      .map((m) => `${m.role === "user" ? "Visitor" : "Ask DysoSphere"}: ${m.text.trim()}`)
      .join("\n\n");
  }, []);

  const ask = useCallback(
    async (rawText: string) => {
      const clean = rawText.trim();
      if (!clean || busy) return;

      const userId = `u-${Date.now()}`;
      const botId = `a-${Date.now() + 1}`;
      const historyForApi = messages
        .filter((m) => m.id !== "welcome" && m.text.trim())
        .slice(-8)
        .map((m) => ({ role: m.role, text: m.text }));

      setMessages((prev) => [
        ...prev,
        { id: userId, role: "user", text: clean },
        { id: botId, role: "assistant", text: "", streaming: true },
      ]);
      setInput("");
      setBusy(true);

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch("/api/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: clean, history: historyForApi, page: pathname }),
          signal: controller.signal,
        });

        if (!res.ok || !res.body) {
          const errJson = (await res.json().catch(() => ({}))) as { error?: string };
          setMessages((prev) =>
            prev.map((m) =>
              m.id === botId
                ? {
                    ...m,
                    streaming: false,
                    text:
                      errJson.error ||
                      "Couldn't reach the assistant right now. Share your details below and a founder will reply within one business day.",
                    card: { kind: "handoff", reason: "Send your question straight to our founders." },
                  }
                : m,
            ),
          );
          return;
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buf = "";

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buf += decoder.decode(value, { stream: true });
          const lines = buf.split("\n");
          buf = lines.pop() || "";

          for (const raw of lines) {
            const line = raw.trim();
            if (!line.startsWith("data:")) continue;
            try {
              const ev = JSON.parse(line.slice(5).trim()) as
                | { type: "delta"; text: string }
                | {
                    type: "meta";
                    engine?: EngineMode;
                    card?: RichCard | null;
                    citations?: Citation[];
                    followUps?: string[];
                  }
                | { type: "done" };

              if (ev.type === "delta" && ev.text) {
                setMessages((prev) =>
                  prev.map((m) => (m.id === botId ? { ...m, text: m.text + ev.text } : m)),
                );
              } else if (ev.type === "meta") {
                if (ev.engine) setEngine(ev.engine);
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === botId
                      ? {
                          ...m,
                          card: ev.card ?? null,
                          citations: ev.citations ?? [],
                          followUps: ev.followUps ?? [],
                        }
                      : m,
                  ),
                );
              } else if (ev.type === "done") {
                setMessages((prev) =>
                  prev.map((m) => (m.id === botId ? { ...m, streaming: false } : m)),
                );
              }
            } catch {
              /* ignore partial SSE frame */
            }
          }
        }
      } catch (e) {
        if ((e as Error)?.name !== "AbortError") {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === botId
                ? {
                    ...m,
                    streaming: false,
                    text: "Connection paused. Drop your name and work email below to send this chat directly to our founders.",
                    card: { kind: "handoff", reason: "A founder replies within one business day." },
                  }
                : m,
            ),
          );
        }
      } finally {
        setMessages((prev) => prev.map((m) => (m.id === botId ? { ...m, streaming: false } : m)));
        setBusy(false);
      }
    },
    [busy, messages, pathname],
  );

  const openHandoffInline = () => {
    setMessages((prev) => [
      ...prev,
      {
        id: `h-${Date.now()}`,
        role: "assistant",
        text: "Share your name and work email below and I'll send this conversation straight to Akash, Mayank & Sriram.",
        card: { kind: "handoff", reason: "We reply within one business day." },
      },
    ]);
  };

  const badgeLabel =
    engine === "spherex-ollama" ? "Powered by SphereX" : engine === "cloud-llm" ? "Live AI" : "Grounded AI";

  const transcript = buildTranscript(messages);

  const drawerTree = open ? (
    <div className="mk mk-ask-portal">
      <div
        className="mk-ask-backdrop"
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
      >
        <aside className="mk-ask-drawer" role="dialog" aria-modal="true" aria-label="Ask DysoSphere AI copilot">
          <div className="mk-ask-head">
            <div className="mk-ask-title">
              <MessageSquare size={16} aria-hidden="true" />
              <strong>Ask DysoSphere</strong>
              <span className={`mk-mono${engine === "spherex-ollama" ? " mk-ask-badge-live" : ""}`}>
                {badgeLabel}
              </span>
            </div>
            <div className="mk-ask-head-btns">
              {messages.length > 0 && (
                <button
                  type="button"
                  className="mk-icon-close"
                  aria-label="Reset conversation"
                  title="New chat"
                  onClick={resetChat}
                >
                  <RotateCcw size={14} />
                </button>
              )}
              <button
                type="button"
                className="mk-icon-close"
                aria-label="Close Ask DysoSphere"
                onClick={() => setOpen(false)}
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="mk-ask-messages" ref={listRef}>
            {displayMessages.map((m, idx) => {
              const isLatest = idx === displayMessages.length - 1;
              return (
                <div key={m.id} className={m.role === "user" ? "mk-ask-user" : "mk-ask-bot-wrap"}>
                  {m.role === "user" ? (
                    <p>{m.text}</p>
                  ) : (
                    <>
                      <div className="mk-ask-bot">
                        <p className="mk-ask-text">
                          {m.text}
                          {m.streaming && <span className="mk-ask-cursor" aria-hidden="true" />}
                        </p>

                        {!m.streaming && m.citations && m.citations.length > 0 && (
                          <div className="mk-ask-cites" aria-label="Sources on this site">
                            {m.citations.map((c) => (
                              <Link
                                key={`${m.id}-${c.href}-${c.label}`}
                                href={c.href}
                                className="mk-ask-cite mk-mono"
                                onClick={() => setOpen(false)}
                              >
                                <Lock size={10} aria-hidden="true" /> {c.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>

                      {!m.streaming && m.card && (
                        <MessageCard
                          card={m.card}
                          transcript={transcript}
                          onCloseDrawer={() => setOpen(false)}
                        />
                      )}

                      {isLatest && !m.streaming && m.followUps && m.followUps.length > 0 && (
                        <div className="mk-ask-starters" role="group" aria-label="Suggested questions">
                          {m.followUps.map((q) => (
                            <button
                              key={q}
                              type="button"
                              className="mk-ask-chip"
                              disabled={busy}
                              onClick={() => ask(q)}
                            >
                              {q}
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <form
            className="mk-ask-form"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <input
              ref={inputRef}
              type="text"
              placeholder="Ask about pricing, workflows, team size, DPDP..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Ask a question about DysoSphere"
              maxLength={500}
            />
            <button type="submit" aria-label="Send question" disabled={!input.trim() || busy}>
              {busy ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
            </button>
          </form>

          <div className="mk-ask-foot">
            <button type="button" className="mk-ask-foot-btn" onClick={openHandoffInline}>
              <UserRound size={12} aria-hidden="true" /> Send chat to founders
            </button>
            <div className="mk-ask-foot-links">
              <Link href={GET_STARTED_HREF} onClick={() => setOpen(false)}>
                Get started →
              </Link>
              <a href={BOOK_DEMO_URL} target="_blank" rel="noopener noreferrer">
                <Calendar size={12} /> Demo
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  ) : null;

  return (
    <>
      <div className="mk-ask-root">
        <button
          type="button"
          className="mk-ask-fab"
          aria-expanded={open}
          aria-label={open ? "Close Ask DysoSphere" : "Ask DysoSphere (Command+K)"}
          onClick={() => setOpen((v) => !v)}
          id="ask-dysosphere-fab"
        >
          {open ? <X size={18} aria-hidden="true" /> : <MessageSquare size={17} aria-hidden="true" />}
          <span>Ask DysoSphere</span>
          <kbd className="mk-ask-kbd mk-mono" aria-hidden="true">
            ⌘K
          </kbd>
        </button>
      </div>
      {typeof document !== "undefined" && drawerTree ? createPortal(drawerTree, document.body) : null}
    </>
  );
}
