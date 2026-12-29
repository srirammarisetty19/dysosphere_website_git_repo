"use client";

// ============================================================================
// Element 6 — Floating "Ask DysoSphere" Assistant Pill & Q&A drawer.
// Grounded strictly in verified company facts, written in direct plain English.
// ============================================================================

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Calendar, MessageSquare, Send, X } from "lucide-react";
import { BOOK_DEMO_URL, CONTACT_EMAIL, GET_STARTED_HREF } from "./site";

type Message = {
  role: "assistant" | "user";
  text: string;
  cta?: { label: string; href: string; external?: boolean };
};

const STARTERS = [
  "Software-only vs Full Stack?",
  "Custom AI models on our data?",
  "How does the 30-day pilot work?",
  "Does it really work offline?",
  "Pricing & lease options?",
] as const;

const KB: { keys: string[]; answer: string; cta?: { label: string; href: string; external?: boolean } }[] = [
  {
    keys: [
      "custom",
      "ml",
      "train",
      "fine-tune",
      "finetune",
      "accuracy",
      "hallucinat",
      "invoice",
      "tally",
      "erp",
      "approval",
      "triage",
      "complex",
      "workflow",
      "neural",
    ],
    answer:
      "Beyond basic chat, SphereX runs multi-step workflows (3-way invoice/PO/GST matching, contract redlines, WhatsApp triage, overnight briefings and approval-gated ERP/email actions). When a workflow needs higher precision than prompting alone, we also train lightweight custom AI (ML) models on your past office records and plug them straight into your local agents. Training stays private and you own the model weights.",
    cta: { label: "Scope custom AI & workflows", href: `${GET_STARTED_HREF}?usecase=custom-ml` },
  },
  {
    keys: ["software", "harness", "hardware", "mac studio", "rtx", "server", "existing", "own hardware", "full stack"],
    answer:
      "You don't need to buy hardware from us. If you already have a Mac Studio, RTX workstation or Linux server, we install SphereX OS, our agent harness and your workflows on your machine (from ₹19,500/mo or ₹1.95L/yr annual + setup & GST, unlimited users). If you want hardware included and installed in your office, pick Full Stack (from ₹39,000/mo EMI/lease, or own outright from ₹4.95L + ₹15,000/mo AMC).",
    cta: { label: "Compare & get started", href: `${GET_STARTED_HREF}?path=software` },
  },
  {
    keys: ["pilot", "trial", "refund", "catch", "30 day", "30-day", "kpi", "guarantee", "50k", "50,000", "25k", "25,000"],
    answer:
      "Our 30-day office pilot starts at ₹25,000 on your own server or ₹50,000 with our office hardware delivered (+ GST). We wire one real workflow, train your staff, and sign 3 measurable pass/fail goals upfront. Hit them and 100% is credited toward your plan. Miss them and we wipe your data with a signed certificate and refund 100% within 7 days.",
    cta: { label: "Start a 30-day pilot", href: `${GET_STARTED_HREF}?plan=pilot` },
  },
  {
    keys: ["offline", "internet", "air-gap", "air gap", "cable", "unplug", "cloud", "privacy", "telemetry"],
    answer:
      "Yes. All AI inference, document search, citations and storage run inside your office network with nothing sent to external cloud AI and no telemetry. Unplug the Ethernet cable and it keeps running. Internet is only needed if you turn on WhatsApp replies, web research or encrypted remote access.",
    cta: { label: "Book an offline demo", href: BOOK_DEMO_URL, external: true },
  },
  {
    keys: ["price", "pricing", "cost", "lease", "buy", "own", "capex", "emi", "amc", "gst", "quote", "money", "rupee", "budget"],
    answer:
      "30-day refundable pilot: ₹25,000 on your server or ₹50,000 with our office hardware (100% credited or refunded). Software + Harness: from ₹19,500/mo or ₹1.95L/yr annual (+ setup). Full Stack (hardware + software + swap warranty + SLA): from ₹39,000/mo EMI/lease, or own outright from ₹4.95L + ₹15,000/mo AMC. All plans include unlimited office users, ₹0 token bills, and an 18% GST invoice (100% ITC eligible).",
    cta: { label: "Send your requirement", href: GET_STARTED_HREF },
  },
  {
    keys: ["dpdp", "hipaa", "compliance", "legal", "law", "clinic", "patient", "ca", "audit", "2027", "data"],
    answer:
      "Under India's DPDP Act (enforcement 13 May 2027), Section 8(1) keeps your organisation accountable as Data Fiduciary for third-party vendor processing. SphereX keeps documents and AI inference inside your office in India, which simplifies residency, per-user permissions and full erasure on request. It is also HIPAA-ready.",
    cta: { label: "Read security details", href: "/security" },
  },
  {
    keys: ["chatgpt", "claude", "openai", "why not", "difference", "nas"],
    answer:
      "Three main differences from ChatGPT Team or cloud AI: sensitive files stay inside your building, SphereX continuously indexes local office scans and runs 24×7 WhatsApp reception and scheduled workflows, and there are no per-token or per-seat AI bills. Unlike a standard NAS, SphereX searches documents by meaning and runs agents on them.",
    cta: { label: "Book a 30-min demo", href: BOOK_DEMO_URL, external: true },
  },
  {
    keys: ["model", "gemma", "llama", "qwen", "mistral", "shut down", "lock-in", "lock in", "break", "warranty"],
    answer:
      "SphereX runs open-weight models (Gemma, Llama, Qwen, Mistral) on standard Linux and PostgreSQL with no cloud tether. You can upgrade models anytime, and your files stay in standard folders you always own. Hardware SLA and lease plans include replacement coverage and immutable snapshots.",
    cta: { label: "See security & open stack", href: "/security" },
  },
  {
    keys: ["city", "bengaluru", "bangalore", "mumbai", "where", "demo", "call", "contact", "founder", "team", "bharat"],
    answer:
      `We are based in Bengaluru & Mumbai (exhibited at Bharat AI Innovation 2026) with on-site installation and local SLA, plus remote deployment across India. We reply within one business day, or you can email ${CONTACT_EMAIL} directly.`,
    cta: { label: "Book a demo", href: BOOK_DEMO_URL, external: true },
  },
];

function matchAnswer(query: string): { answer: string; cta?: { label: string; href: string; external?: boolean } } {
  const q = query.toLowerCase();
  let best = { score: 0, item: null as (typeof KB)[number] | null };
  for (const item of KB) {
    let score = 0;
    for (const k of item.keys) {
      if (q.includes(k)) score += k.length > 5 ? 3 : 2;
    }
    if (score > best.score) best = { score, item };
  }
  if (best.item) return { answer: best.item.answer, cta: best.item.cta };
  return {
    answer:
      "DysoSphere provides private AI either as Software + Agent Harness on your hardware (from ₹19,500/mo) or as a Full Stack setup with hardware installed in your office (from ₹39,000/mo EMI/lease or ₹4.95L outright + AMC, starting with a refundable ₹25K/₹50K 30-day pilot). Share your workflow and a founder will reply within one business day.",
    cta: { label: "Share your requirement", href: GET_STARTED_HREF },
  };
}

export function AskAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Ask anything about software-only vs full stack, pricing, our 30-day refundable pilot, offline setup, or India's DPDP Act.",
    },
  ]);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function ask(text: string) {
    const clean = text.trim();
    if (!clean) return;
    const hit = matchAnswer(clean);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: clean },
      { role: "assistant", text: hit.answer, cta: hit.cta },
    ]);
    setInput("");
  }

  return (
    <div className="mk-ask-root">
      {open && (
        <div className="mk-ask-panel" role="dialog" aria-label="Ask DysoSphere">
          <div className="mk-ask-head">
            <div className="mk-ask-title">
              <MessageSquare size={15} aria-hidden="true" />
              <strong>Ask DysoSphere</strong>
              <span className="mk-mono">Instant</span>
            </div>
            <button type="button" className="mk-icon-close" aria-label="Close assistant" onClick={() => setOpen(false)}>
              <X size={16} />
            </button>
          </div>

          <div className="mk-ask-messages" ref={listRef}>
            {messages.map((m, idx) => (
              <div key={idx} className={m.role === "user" ? "mk-ask-user" : "mk-ask-bot"}>
                <p>{m.text}</p>
                {m.cta && (
                  <div className="mk-ask-cta">
                    {m.cta.external ? (
                      <a href={m.cta.href} target="_blank" rel="noopener noreferrer" className="mk-link">
                        {m.cta.label} <ArrowRight size={13} />
                      </a>
                    ) : (
                      <Link href={m.cta.href} className="mk-link" onClick={() => setOpen(false)}>
                        {m.cta.label} <ArrowRight size={13} />
                      </Link>
                    )}
                  </div>
                )}
              </div>
            ))}

            <div className="mk-ask-starters">
              {STARTERS.map((q) => (
                <button key={q} type="button" className="mk-ask-chip" onClick={() => ask(q)}>
                  {q}
                </button>
              ))}
            </div>
          </div>

          <form
            className="mk-ask-form"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <input
              type="text"
              placeholder="Ask about pricing, pilots, offline AI..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Ask a question about DysoSphere"
            />
            <button type="submit" aria-label="Send question" disabled={!input.trim()}>
              <Send size={15} />
            </button>
          </form>

          <div className="mk-ask-foot">
            <Link href={GET_STARTED_HREF} onClick={() => setOpen(false)}>
              Get started →
            </Link>
            <a href={BOOK_DEMO_URL} target="_blank" rel="noopener noreferrer">
              <Calendar size={12} /> Book a demo
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        className="mk-ask-fab"
        aria-expanded={open}
        aria-label={open ? "Close Ask DysoSphere" : "Ask DysoSphere"}
        onClick={() => setOpen((v) => !v)}
        id="ask-dysosphere-fab"
      >
        {open ? <X size={18} aria-hidden="true" /> : <MessageSquare size={17} aria-hidden="true" />}
        <span>Ask DysoSphere</span>
      </button>
    </div>
  );
}
