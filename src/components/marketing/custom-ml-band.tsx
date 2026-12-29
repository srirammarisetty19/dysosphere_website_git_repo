"use client";

// ============================================================================
// Interactive "Generic AI vs. Custom AI (ML)" Visual Playground.
// Shows real Indian office inputs side-by-side so non-technical buyers
// instantly see what generic prompt-only AI misses vs. how a specialist ML
// model trained on their own records plugs into SphereX local agents.
// ============================================================================

import Link from "next/link";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Cpu,
  FileScan,
  FileText,
  Lock,
  MessageSquare,
  Scale,
  XCircle,
} from "lucide-react";
import { GET_STARTED_HREF } from "./site";

type Scenario = {
  id: string;
  tab: string;
  sub: string;
  Icon: typeof FileScan;
  sourceLabel: string;
  sourceMeta: string;
  inputText: string;
  modelName: string;
  modelMeta: string;
  agentMeta: string;
  genericOutput: string;
  genericMisses: string[];
  genericImpact: string;
  customChecks: { label: string; value: string }[];
  customAction: string;
  customImpact: string;
};

const SCENARIOS: Scenario[] = [
  {
    id: "gst-bill",
    tab: "Messy GST Bill",
    sub: "Bill Reader ML",
    Icon: FileScan,
    sourceLabel: "REAL OFFICE INPUT",
    sourceMeta: "Scanned Vendor PDF · Skewed stamp",
    inputText:
      "INV #4812 · GSTIN 29AABCU9603R1ZM · 12× Units ₹78,000 + Freight ₹1,400 · IGST 18% · Ref PO #882",
    modelName: "Bill Reader AI (ML)",
    modelMeta: "Trained on your past bills · 14 ms",
    agentMeta: "3-way PO + Tally check",
    genericOutput: "Extracted Subtotal: ₹78,000 · Tax: ₹14,040 · Total: ₹92,040",
    genericMisses: ["Missed Freight IGST (₹252)", "PO #882 price not checked"],
    genericImpact: "Accountant re-types the bill manually; GST input credit mismatch risk.",
    customChecks: [
      { label: "GSTIN & HSN 8471", value: "Verified" },
      { label: "Freight + IGST 18%", value: "₹1,400 + ₹252" },
      { label: "3-way match (PO #882)", value: "Exact match" },
    ],
    customAction: "Tally voucher drafted · Queued for 1-click finance approval",
    customImpact: "Zero missed ITC and ~8 minutes saved on every vendor bill.",
  },
  {
    id: "hinglish-wa",
    tab: "Hinglish Patient WA",
    sub: "Urgency Triage ML",
    Icon: MessageSquare,
    sourceLabel: "REAL OFFICE INPUT",
    sourceMeta: "9:42 PM · Patient WhatsApp",
    inputText:
      "\"Sir subah se chest tight lag raha hai aur chakkar aa raha hai, kal subah ka slot milega?\"",
    modelName: "Urgency Triage AI (ML)",
    modelMeta: "Trained on clinic triage rules · 11 ms",
    agentMeta: "Escalates & alerts staff",
    genericOutput: "\"Sure! Tomorrow 11:00 AM slot is open (₹800). Reply 1 to confirm booking.\"",
    genericMisses: ["Missed urgent cardiac red flag", "Booked routine next-day slot"],
    genericImpact: "Urgent Hinglish symptom treated like a normal appointment request.",
    customChecks: [
      { label: "Urgency score", value: "HIGH · Cardiac red flag" },
      { label: "Routine booking", value: "Paused automatically" },
      { label: "Escalation", value: "On-call doctor alerted" },
    ],
    customAction: "Emergency guidance sent in 4s · Doctor notified with message context",
    customImpact: "Critical cases caught immediately; patient records stay inside clinic.",
  },
  {
    id: "scanned-contract",
    tab: "Scanned Contract",
    sub: "Clause Risk ML",
    Icon: Scale,
    sourceLabel: "REAL OFFICE INPUT",
    sourceMeta: "Vendor MSA · Page 18 Scan (Offline)",
    inputText:
      "\"Sec 14.2: Vendor liability capped at 1 month fee. Agreement auto-renews 36 months unless 90-day written notice is served.\"",
    modelName: "Clause Risk AI (ML)",
    modelMeta: "Trained on your firm's playbook · 19 ms",
    agentMeta: "Cites page + drafts redline",
    genericOutput: "\"Summary: Standard commercial vendor agreement with normal renewal terms.\"",
    genericMisses: ["Missed 36-month auto-renewal", "Missed 1-month liability cap"],
    genericImpact: "Risky lock-in slips into signing, or senior counsel spends hours re-reading.",
    customChecks: [
      { label: "Risk flags", value: "2 HIGH RISK clauses" },
      { label: "Exact citation", value: "Sec 14.2 · Page 18" },
      { label: "Privacy mode", value: "Internet OFF · Local OCR" },
    ],
    customAction: "Redline drafted (12-mo cap + 30-day opt-out) for lawyer review",
    customImpact: "Flags buried clauses in seconds without uploading client files to cloud.",
  },
  {
    id: "client-quote",
    tab: "Client Quote Draft",
    sub: "Firm Style ML",
    Icon: BookOpenCheck,
    sourceLabel: "REAL OFFICE INPUT",
    sourceMeta: "Inbound Email + Past Rate Sheet",
    inputText:
      "\"Send AMC quote for 3 Bengaluru sites with 18% GST breakup, payment milestones and our standard swap SLA.\"",
    modelName: "Firm Style AI (ML)",
    modelMeta: "Trained on approved quotes · 16 ms",
    agentMeta: "Pulls rates + awaits sign-off",
    genericOutput: "\"Dear Valued Customer, thank you for your inquiry. Estimated price is ₹1,20,000...\"",
    genericMisses: ["Guessed wrong rate card", "Missing GST & SLA annexure"],
    genericImpact: "Generic US-style draft that your manager has to rewrite from scratch.",
    customChecks: [
      { label: "Rate card & terms", value: "Matched Q4 sheet" },
      { label: "18% GST breakup", value: "Verified + ITC format" },
      { label: "Approval gate", value: "1-click manager sign-off" },
    ],
    customAction: "Ready-to-send PDF drafted in your exact layout · Audit logged",
    customImpact: "Accurate quotes go out in 2 minutes in your exact format, zero guesses.",
  },
];

const HOW_STEPS = [
  { num: "01", title: "Your past records", sub: "Few hundred examples · stays private" },
  { num: "02", title: "Specialist ML model", sub: "Runs locally in ms · you own weights" },
  { num: "03", title: "Plugs into local agents", sub: "Higher accuracy · ₹0 token bills" },
] as const;

export function CustomAiBand() {
  const [activeId, setActiveId] = useState<string>(SCENARIOS[0].id);
  const current = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0];

  return (
    <div className="mk-cmai">
      <div className="mk-cmai-head">
        <p className="mk-eyebrow" style={{ marginBottom: 10 }}>
          <Cpu size={13} aria-hidden="true" /> Custom AI models · ML
        </p>
        <h2 className="mk-h2" id="custom-ai-title">
          Generic AI guesses. <span className="mk-grad">Custom AI trained on your data gets it right.</span>
        </h2>
        <p className="mk-lead" style={{ marginTop: 14, maxWidth: 680 }}>
          Pick a real office example below to see how a lightweight specialist AI (ML) model plugged into your local
          agent prevents costly mistakes.
        </p>
      </div>

      {/* 1. Interactive 4-Scenario Selector */}
      <div className="mk-cmai-tabs" role="tablist" aria-label="Custom AI real office examples">
        {SCENARIOS.map((sc) => {
          const Icon = sc.Icon;
          const selected = sc.id === current.id;
          return (
            <button
              key={sc.id}
              type="button"
              role="tab"
              id={`cmai-tab-${sc.id}`}
              aria-selected={selected}
              aria-controls="cmai-playground-panel"
              className={`mk-cmai-tab${selected ? " is-active" : ""}`}
              onClick={() => setActiveId(sc.id)}
            >
              <span className="mk-cmai-tab-ico">
                <Icon size={16} aria-hidden="true" />
              </span>
              <span className="mk-cmai-tab-copy">
                <strong>{sc.tab}</strong>
                <em className="mk-mono">{sc.sub}</em>
              </span>
            </button>
          );
        })}
      </div>

      {/* 2. Live Playground Stage */}
      <div
        className="mk-cmai-stage"
        id="cmai-playground-panel"
        role="tabpanel"
        aria-labelledby={`cmai-tab-${current.id}`}
      >
        {/* Top Real Office Input Strip */}
        <div className="mk-cmai-input-card">
          <div className="mk-cmai-input-head">
            <span className="mk-cmai-input-pill mk-mono">
              <FileText size={12} aria-hidden="true" /> {current.sourceLabel}
            </span>
            <span className="mk-mono mk-dim">{current.sourceMeta}</span>
          </div>
          <p className="mk-cmai-input-body mk-mono">{current.inputText}</p>
        </div>

        {/* Side-by-Side Diff: Generic Prompt-Only AI vs DysoSphere Custom AI (ML) + Local Agent */}
        <div className="mk-cmai-diff" key={current.id}>
          {/* Left: Generic AI failure */}
          <div className="mk-cmai-pane mk-cmai-pane-bad" aria-label="Generic prompt-only AI result">
            <div className="mk-cmai-pane-head">
              <span className="mk-cmai-pane-title">
                <AlertTriangle size={14} aria-hidden="true" /> Generic prompt-only AI
              </span>
              <span className="mk-cmai-badge-bad mk-mono">Guesses from prompt</span>
            </div>

            <div className="mk-cmai-bad-box mk-mono">{current.genericOutput}</div>

            <div className="mk-cmai-misses">
              {current.genericMisses.map((miss) => (
                <span key={miss} className="mk-cmai-miss-chip mk-mono">
                  <XCircle size={12} aria-hidden="true" /> {miss}
                </span>
              ))}
            </div>

            <div className="mk-cmai-impact mk-cmai-impact-bad">
              <XCircle size={15} aria-hidden="true" />
              <span>{current.genericImpact}</span>
            </div>
          </div>

          {/* Right: DysoSphere Custom AI (ML) + Local Agent precision */}
          <div className="mk-cmai-pane mk-cmai-pane-good" aria-label="DysoSphere Custom AI and local agent result">
            <div className="mk-cmai-pane-head">
              <span className="mk-cmai-pane-title mk-cmai-pane-title-good">
                <Cpu size={14} aria-hidden="true" /> DysoSphere · Custom AI (ML) + Agent
              </span>
              <span className="mk-cmai-badge-good mk-mono">Runs locally in ms</span>
            </div>

            {/* Animated 2-node ML -> Agent micro-pipeline */}
            <div className="mk-cmai-pipe" aria-label={`${current.modelName} feeds SphereX Local Agent`}>
              <div className="mk-cmai-pipe-node mk-cmai-pipe-ml">
                <strong>{current.modelName}</strong>
                <span className="mk-mono">{current.modelMeta}</span>
              </div>
              <div className="mk-cmai-pipe-wire" aria-hidden="true">
                <span className="mk-cmai-pipe-pulse" />
                <ArrowRight size={13} />
              </div>
              <div className="mk-cmai-pipe-node mk-cmai-pipe-agent">
                <strong>SphereX Local Agent</strong>
                <span className="mk-mono">{current.agentMeta}</span>
              </div>
            </div>

            {/* Structured verified checks */}
            <div className="mk-cmai-checks">
              {current.customChecks.map((row) => (
                <div key={row.label} className="mk-cmai-check-row">
                  <span className="mk-cmai-check-lbl">
                    <CheckCircle2 size={13} aria-hidden="true" /> {row.label}
                  </span>
                  <strong className="mk-mono">{row.value}</strong>
                </div>
              ))}
            </div>

            <div className="mk-cmai-action-bar mk-mono">{current.customAction}</div>

            <div className="mk-cmai-impact mk-cmai-impact-good">
              <CheckCircle2 size={15} aria-hidden="true" />
              <span>{current.customImpact}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Compact 3-Step Visual "How We Build It" Strip */}
      <div className="mk-cmai-how" aria-label="How custom AI models are built and plugged in">
        {HOW_STEPS.map((step, idx) => (
          <div key={step.num} className="mk-cmai-how-item">
            <span className="mk-cmai-how-num mk-mono">{step.num}</span>
            <div className="mk-cmai-how-copy">
              <strong>{step.title}</strong>
              <span className="mk-mono">{step.sub}</span>
            </div>
            {idx < HOW_STEPS.length - 1 && (
              <ArrowRight size={14} className="mk-cmai-how-arr" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>

      {/* 4. Bottom Trust Chips + Pre-filled CTA */}
      <div className="mk-cmai-foot">
        <div className="mk-ind-chips">
          <span className="mk-mono">
            <Lock size={11} style={{ display: "inline", verticalAlign: "-1px", marginRight: 5 }} aria-hidden="true" />
            Data stays private
          </span>
          <span className="mk-mono">You own the model weights</span>
          <span className="mk-mono">Optional add-on after pilot</span>
        </div>
        <Link href={`${GET_STARTED_HREF}?usecase=custom-ml`} className="mk-link" id="custom-ai-cta">
          Scope custom AI <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
