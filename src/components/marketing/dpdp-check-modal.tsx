"use client";

// ============================================================================
// Element 5 — 60-Second Interactive DPDP & AI Privacy Self-Check.
// Ported cleanly from server/ai_server/summit/assessment.py (pure client-side
// scoring, accurate DPDP Act Sec. 8(1) language, optional post-score summary).
// ============================================================================

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Loader2,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  X,
} from "lucide-react";
import { BOOK_DEMO_URL, GET_STARTED_HREF } from "./site";

type AreaKey = "shadow" | "pii" | "residency" | "erasure";

type QuestionDef = {
  id: string;
  area: AreaKey | null;
  text: string;
  options: { id: string; label: string; hint: string; score: number | null }[];
};

const QUESTIONS: QuestionDef[] = [
  {
    id: "use",
    area: "shadow",
    text: "How does your team use AI today?",
    options: [
      { id: "shadow", label: "Staff use public ChatGPT / Claude", hint: "Personal accounts, no firm-level control", score: 0 },
      { id: "cloud", label: "Company cloud AI accounts", hint: "Paid team seats on external cloud", score: 50 },
      { id: "none", label: "No external AI yet", hint: "Looking to adopt AI safely from day one", score: 100 },
    ],
  },
  {
    id: "pii",
    area: "pii",
    text: "Does personal or client data (customers, patients, employees) ever go into online AI tools?",
    options: [
      { id: "often", label: "Often", hint: "Contracts, records or client notes pasted regularly", score: 0 },
      { id: "some", label: "Sometimes / not sure", hint: "Hard to enforce across every desk", score: 40 },
      { id: "never", label: "Never", hint: "Strictly blocked and audited", score: 100 },
    ],
  },
  {
    id: "store",
    area: "residency",
    text: "Where is your sensitive business data stored today?",
    options: [
      { id: "foreign", label: "Foreign cloud tools", hint: "Google Drive, Dropbox or US SaaS servers", score: 0 },
      { id: "india", label: "Indian cloud / data centre", hint: "Hosted in India by a third-party vendor", score: 60 },
      { id: "onprem", label: "Our own premises", hint: "Local office server or NAS", score: 100 },
    ],
  },
  {
    id: "erase",
    area: "erasure",
    text: "If a customer asks, could you erase their personal data everywhere (including AI histories)?",
    options: [
      { id: "no", label: "No / not sure", hint: "Copies exist across staff chats & folders", score: 0 },
      { id: "partly", label: "Partly", hint: "Main records yes, AI tools or exports no", score: 50 },
      { id: "yes", label: "Yes, completely", hint: "Single controlled store with clean deletion", score: 100 },
    ],
  },
  {
    id: "spend",
    area: null,
    text: "Roughly what does your team spend on AI tools or APIs each month?",
    options: [
      { id: "zero", label: "Nothing yet", hint: "Evaluating private AI before scaling", score: null },
      { id: "low", label: "Under ₹50,000 / mo", hint: "Seats & ad-hoc cloud subscriptions", score: null },
      { id: "high", label: "Over ₹50,000 / mo", hint: "Growing team seats or automated APIs", score: null },
    ],
  },
];

const AREA_LABELS: Record<AreaKey, string> = {
  shadow: "Shadow AI control",
  pii: "Personal data exposure",
  residency: "Data residency",
  erasure: "Erasure readiness",
};

const RISKS: Record<string, { risk: string; fix: string }> = {
  "shadow:0": {
    risk: "Staff use public AI tools on their own, so confidential files leave without firm oversight.",
    fix: "Give every employee a fast private AI assistant inside your office so nothing leaves your network.",
  },
  "shadow:50": {
    risk: "Cloud AI runs on third-party infrastructure: every prompt and uploaded file goes outside your office.",
    fix: "Run open models on SphereX inside your network (on your hardware or ours) with the same convenience.",
  },
  "pii:0": {
    risk: "Personal data regularly reaches external AI tools; under DPDP Act Sec. 8(1), your firm remains accountable as Data Fiduciary.",
    fix: "Keep AI inference on-premise with per-user permissions and zero external cloud AI processors.",
  },
  "pii:40": {
    risk: "Without an approved local tool, it's hard to guarantee personal data isn't pasted into external AI.",
    fix: "Provide a faster, company-aware private AI on SphereX so staff naturally stop pasting into public chat.",
  },
  "residency:0": {
    risk: "Sensitive records sit on foreign cloud tools, complicating vendor governance and erasure workflows.",
    fix: "Keep both your encrypted document vault and AI processing physically inside your office in India.",
  },
  "residency:60": {
    risk: "Data sits in an Indian cloud, but AI processing still depends on third-party servers.",
    fix: "Bring AI inference directly to your local network with zero telemetry and optional air-gap mode.",
  },
  "erasure:0": {
    risk: "Erasing one individual's data on request is difficult when copies are scattered across cloud AI histories.",
    fix: "One private encrypted vault with local indexing: delete once and it's gone everywhere.",
  },
  "erasure:50": {
    risk: "Partial erasure leaves blind spots inside past AI chats and external exports.",
    fix: "Consolidate files and AI memory in one local SphereX vault with clean per-record deletion.",
  },
};

function evaluateAnswers(answers: Record<string, string>) {
  const areaScores: { key: AreaKey; label: string; score: number }[] = [];
  for (const q of QUESTIONS) {
    if (!q.area) continue;
    const chosen = answers[q.id];
    const opt = q.options.find((o) => o.id === chosen);
    areaScores.push({ key: q.area, label: AREA_LABELS[q.area], score: opt?.score ?? 0 });
  }
  const total = Math.round(areaScores.reduce((acc, a) => acc + a.score, 0) / areaScores.length);
  const band =
    total < 50
      ? { label: "At risk", tone: "bad" as const }
      : total < 80
        ? { label: "Needs work", tone: "warn" as const }
        : { label: "Ready", tone: "good" as const };

  const risks = [...areaScores]
    .sort((a, b) => a.score - b.score)
    .map((a) => {
      const hit = RISKS[`${a.key}:${a.score}`];
      return hit ? { label: a.label, ...hit } : null;
    })
    .filter((r): r is { label: string; risk: string; fix: string } => r !== null)
    .slice(0, 3);

  return { total, band, areaScores, risks };
}

export function DpdpCheckTrigger({
  label = "Run 60-second DPDP privacy check",
  variant = "secondary",
  id = "dpdp-check-open",
}: {
  label?: string;
  variant?: "primary" | "secondary";
  id?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={`mk-btn mk-btn-${variant} mk-btn-md`}
        onClick={() => setOpen(true)}
        id={id}
      >
        <ShieldCheck size={16} aria-hidden="true" /> {label} <ArrowRight size={15} className="mk-arrow" />
      </button>
      {open && <DpdpCheckModal onClose={() => setOpen(false)} />}
    </>
  );
}

function DpdpCheckModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const finished = step >= QUESTIONS.length;
  const result = finished ? evaluateAnswers(answers) : null;

  function choose(optionId: string) {
    const q = QUESTIONS[step];
    setAnswers((prev) => ({ ...prev, [q.id]: optionId }));
    setStep((s) => s + 1);
  }

  function reset() {
    setAnswers({});
    setStep(0);
    setSent(false);
    setSendError("");
  }

  async function sendChecklist(e: React.FormEvent) {
    e.preventDefault();
    if (!result) return;
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setSendError("Please enter a valid work email.");
      return;
    }
    setSending(true);
    setSendError("");
    try {
      const summary = [
        `DPDP Privacy Self-Check Score: ${result.total}/100 (${result.band.label})`,
        ...result.areaScores.map((a) => `- ${a.label}: ${a.score}/100`),
        `Monthly AI spend: ${answers.spend || "unspecified"}`,
      ].join("\n");

      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stage: "initial",
          path: `DPDP Self-Check (${result.total}/100 · ${result.band.label})`,
          name: email.trim().split("@")[0] || "Privacy check lead",
          email: email.trim(),
          useCases: "DPDP 1-page action checklist request",
          goalNote: summary,
        }),
      });
      if (res.ok) {
        setSent(true);
      } else {
        setSendError("Could not send right now. Please book a demo or email contact@dysosphere.ai.");
      }
    } catch {
      setSendError("Could not send right now. Please book a demo or email contact@dysosphere.ai.");
    } finally {
      setSending(false);
    }
  }

  const ringRadius = 38;
  const ringCirc = 2 * Math.PI * ringRadius;

  const modalTree = (
    <div className="mk mk-modal-portal">
      <div
        className="mk-modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dpdp-modal-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="mk-modal-card">
        <div className="mk-modal-head">
          <div>
            <span className="mk-eyebrow" style={{ marginBottom: 4 }}>
              India DPDP Act · May 2027
            </span>
            <h2 className="mk-h3" id="dpdp-modal-title" style={{ fontSize: "1.25rem" }}>
              60-second AI privacy readiness check
            </h2>
          </div>
          <button type="button" className="mk-icon-close" aria-label="Close privacy check" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {!finished ? (
          <div className="mk-dpdp-body">
            <div className="mk-dpdp-progress">
              <div className="mk-dpdp-bar">
                <span style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }} />
              </div>
              <span className="mk-mono mk-dim" style={{ fontSize: "0.78rem" }}>
                {step + 1} / {QUESTIONS.length}
              </span>
            </div>

            <h3 className="mk-h3" style={{ fontSize: "1.18rem", marginTop: 18 }}>
              {QUESTIONS[step].text}
            </h3>

            <div className="mk-dpdp-options">
              {QUESTIONS[step].options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className="mk-dpdp-opt"
                  onClick={() => choose(opt.id)}
                >
                  <div>
                    <strong>{opt.label}</strong>
                    <span>{opt.hint}</span>
                  </div>
                  <ArrowRight size={16} className="mk-arrow" aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className="mk-dpdp-foot">
              {step > 0 ? (
                <button type="button" className="mk-cap-back" onClick={() => setStep((s) => s - 1)}>
                  <ArrowLeft size={14} /> Previous
                </button>
              ) : (
                <span className="mk-dim" style={{ fontSize: "0.8rem" }}>
                  No email needed to see your score.
                </span>
              )}
              <span className="mk-dim" style={{ fontSize: "0.78rem" }}>
                Indicative self-check, not legal advice.
              </span>
            </div>
          </div>
        ) : (
          result && (
            <div className="mk-dpdp-result">
              <div className="mk-dpdp-score-row">
                <svg width="96" height="96" viewBox="0 0 96 96" className="mk-score-ring" aria-hidden="true">
                  <circle cx="48" cy="48" r={ringRadius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="7" />
                  <circle
                    cx="48"
                    cy="48"
                    r={ringRadius}
                    fill="none"
                    stroke={
                      result.band.tone === "bad"
                        ? "#ff5d5d"
                        : result.band.tone === "warn"
                          ? "#ffc24b"
                          : "#3ddc84"
                    }
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray={ringCirc}
                    strokeDashoffset={ringCirc * (1 - result.total / 100)}
                    transform="rotate(-90 48 48)"
                  />
                  <text x="48" y="47" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="700">
                    {result.total}
                  </text>
                  <text x="48" y="63" textAnchor="middle" fill="#8b95a7" fontSize="10">
                    / 100
                  </text>
                </svg>

                <div style={{ flex: 1 }}>
                  <span className={`mk-band mk-band-${result.band.tone} mk-mono`}>{result.band.label}</span>
                  <div className="mk-dpdp-areas">
                    {result.areaScores.map((a) => (
                      <div key={a.key} className="mk-area-row">
                        <span>{a.label}</span>
                        <div className="mk-area-track">
                          <i
                            style={{
                              width: `${a.score}%`,
                              background: a.score < 50 ? "#ff5d5d" : a.score < 80 ? "#ffc24b" : "#3ddc84",
                            }}
                          />
                        </div>
                        <em className="mk-mono">{a.score}</em>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {result.risks.length > 0 ? (
                <div className="mk-dpdp-risks">
                  {result.risks.map((r) => (
                    <div key={r.label} className="mk-risk-item">
                      <div className="mk-risk-q">
                        <ShieldAlert size={15} aria-hidden="true" />
                        <span>
                          <strong>{r.label}:</strong> {r.risk}
                        </span>
                      </div>
                      <div className="mk-risk-fix">
                        <CheckCircle2 size={14} aria-hidden="true" />
                        <span>{r.fix}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mk-alert mk-alert-ok" style={{ marginTop: 16 }}>
                  <CheckCircle2 size={18} />
                  <div>
                    You&apos;re in strong shape: your data stays under your control. SphereX lets your team add
                    private AI agents without weakening that boundary.
                  </div>
                </div>
              )}

              {/* Optional post-value checklist capture */}
              <div className="mk-dpdp-gate">
                {sent ? (
                  <div className="mk-alert mk-alert-ok" role="status">
                    <CheckCircle2 size={18} />
                    <div>Sent. We&apos;ll email your 1-page action summary within one business day.</div>
                  </div>
                ) : (
                  <form className="mk-dpdp-email-form" onSubmit={sendChecklist} noValidate>
                    <label htmlFor="dpdp-email">
                      Want a 1-page action summary and offline demo plan? <em>(optional)</em>
                    </label>
                    <div className="mk-dpdp-email-row">
                      <input
                        id="dpdp-email"
                        type="email"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                      <button type="submit" className="mk-btn mk-btn-primary mk-btn-md" disabled={sending}>
                        {sending ? <Loader2 size={16} className="animate-spin" /> : "Email summary"}
                      </button>
                    </div>
                    {sendError && <p className="mk-dpdp-err">{sendError}</p>}
                  </form>
                )}
              </div>

              <div className="mk-dpdp-result-actions">
                <button type="button" className="mk-cap-back" onClick={reset}>
                  <RotateCcw size={14} /> Retake
                </button>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <Link href={`${GET_STARTED_HREF}?plan=pilot`} className="mk-btn mk-btn-secondary mk-btn-sm" onClick={onClose}>
                    Start a pilot
                  </Link>
                  <a
                    href={BOOK_DEMO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mk-btn mk-btn-primary mk-btn-sm"
                  >
                    <Calendar size={14} /> Book a demo
                  </a>
                </div>
              </div>

              <p className="mk-dim" style={{ fontSize: "0.75rem", marginTop: 12 }}>
                Indicative self-check, not legal advice. Under India&apos;s DPDP Act (full enforcement 13 May 2027),
                organisations remain accountable as Data Fiduciaries under Section 8(1); compliance also depends on
                your own notice, consent and retention policies.
              </p>
            </div>
          )
        )}
        </div>
      </div>
    </div>
  );

  return typeof document !== "undefined" ? createPortal(modalTree, document.body) : null;
}

