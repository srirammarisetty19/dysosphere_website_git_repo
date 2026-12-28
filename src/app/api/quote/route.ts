// ============================================================================
// POST /api/quote — handles requirements from /get-started (both Step 1 initial
// requirement and Step 2 optional sizing details) as well as legacy quote fields.
//
// Delivery: if RESEND_API_KEY is set, sends email via Resend's REST API to
// QUOTE_TO_EMAIL (default contact@dysosphere.ai). Otherwise returns 503 with
// { fallback: "mailto" } so the client opens a pre-filled email and no enquiry
// is ever silently lost.
//
// Env:
//   RESEND_API_KEY     — enables email delivery
//   QUOTE_TO_EMAIL     — recipient (default contact@dysosphere.ai)
//   QUOTE_FROM_EMAIL   — verified sender (default "DysoSphere Website <website@dysosphere.ai>")
// ============================================================================

import { NextResponse } from "next/server";

type QuotePayload = {
  stage?: string;
  requestId?: string;
  path?: string;
  plan?: string;
  name?: string;
  email?: string;
  useCases?: string;
  goalNote?: string;
  company?: string;
  city?: string;
  phone?: string;
  industry?: string;
  teamSize?: string;
  startingOption?: string;
  timeline?: string;
  storage?: string;
  existingHardware?: string;
  message?: string;
  website?: string; // honeypot
};

const MAX = 2000;
const clean = (v: unknown, max = 240) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let body: QuotePayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Bots fill hidden fields; pretend success so they don't retry.
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const data = {
    stage: clean(body.stage, 20) || "initial",
    requestId: clean(body.requestId, 20),
    path: clean(body.path, 120),
    plan: clean(body.plan, 60),
    name: clean(body.name, 160),
    email: clean(body.email, 200),
    useCases: clean(body.useCases, 500),
    goalNote: clean(body.goalNote, MAX),
    company: clean(body.company, 160),
    city: clean(body.city, 80),
    phone: clean(body.phone, 40),
    industry: clean(body.industry, 80),
    teamSize: clean(body.teamSize, 40),
    startingOption: clean(body.startingOption, 120),
    timeline: clean(body.timeline, 60),
    storage: clean(body.storage, 40),
    existingHardware: clean(body.existingHardware, 240),
    message: clean(body.message, MAX),
  };

  if (!data.name || !data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return NextResponse.json({ error: "Please provide your name and a valid work email." }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.info("[quote] Email delivery not configured; client will fall back to mailto.", {
      stage: data.stage,
      path: data.path,
      company: data.company,
    });
    return NextResponse.json({ fallback: "mailto" }, { status: 503 });
  }

  const rows: [string, string][] = [
    ["Reference", data.requestId ? `#${data.requestId}` : ""],
    ["Stage", data.stage === "details" ? "Additional sizing details" : "New requirement"],
    ["Deployment path", data.path],
    ["Plan interest", data.plan],
    ["Name", data.name],
    ["Work email", data.email],
    ["Use cases", data.useCases],
    ["Workflow note", data.goalNote],
    ["Company", data.company],
    ["City", data.city],
    ["Phone / WhatsApp", data.phone],
    ["Industry", data.industry],
    ["Team size", data.teamSize],
    ["Starting option", data.startingOption],
    ["Timeline", data.timeline],
    ["Data volume", data.storage],
    ["Existing hardware", data.existingHardware],
    ["Additional notes", data.message],
  ];

  const heading =
    data.stage === "details"
      ? `Additional details added${data.requestId ? ` (#${escapeHtml(data.requestId)})` : ""}`
      : `New DysoSphere requirement${data.requestId ? ` (#${escapeHtml(data.requestId)})` : ""}`;

  const html = `<h2>${heading}</h2><table cellpadding="6">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td valign="top"><strong>${k}</strong></td><td>${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;

  const text = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

  const shortTag = data.path.toLowerCase().includes("software")
    ? "Software + harness"
    : data.path.toLowerCase().includes("full")
      ? "Full stack"
      : "Inquiry";

  const who = data.company ? `${data.name} (${data.company})` : data.name;
  const subject =
    data.stage === "details"
      ? `[Details · ${shortTag}] ${who}${data.requestId ? ` #${data.requestId}` : ""}`
      : `[${data.plan === "pilot" ? "Pilot · " : ""}${shortTag}] New requirement — ${who}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.QUOTE_FROM_EMAIL || "DysoSphere Website <website@dysosphere.ai>",
        to: [process.env.QUOTE_TO_EMAIL || "contact@dysosphere.ai"],
        reply_to: data.email,
        subject,
        html,
        text,
      }),
    });
    if (!res.ok) {
      console.error("[quote] Resend error", res.status, await res.text());
      return NextResponse.json({ fallback: "mailto" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[quote] Delivery failed", err);
    return NextResponse.json({ fallback: "mailto" }, { status: 502 });
  }
}
