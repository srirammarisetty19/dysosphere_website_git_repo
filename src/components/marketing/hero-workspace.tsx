"use client";

// ============================================================================
// Hero visual — interactive local AI workspace preview (no hardware box render).
// Demonstrates cited documents, 24×7 WhatsApp replies, and scheduled briefings
// running privately inside the customer's office.
// ============================================================================

import { useEffect, useState } from "react";
import { CalendarClock, FileText, Lock, MessageCircle, WifiOff } from "lucide-react";

type Example = {
  id: string;
  label: string;
  Icon: typeof FileText;
  status: string;
  offline: boolean;
  promptLabel: string;
  prompt: string;
  answer: React.ReactNode;
  meta: string;
};

const EXAMPLES: Example[] = [
  {
    id: "docs",
    label: "Documents",
    Icon: FileText,
    status: "Internet: OFF · Local",
    offline: true,
    promptLabel: "Team query",
    prompt: "Flag any uncapped liability or auto-renewal clauses in our 2025 vendor contracts.",
    answer: (
      <>
        <strong>Found 2 clauses across 14 contracts:</strong>
        <ul>
          <li>
            <span>
              <strong>Vendor-Agreement-v3.pdf (p. 11)</strong> — indemnity cap removed in revision 3.
            </span>
          </li>
          <li>
            <span>
              <strong>Annual-MSA.pdf (p. 6)</strong> — auto-renews unless cancelled 60 days prior.
            </span>
          </li>
        </ul>
      </>
    ),
    meta: "4,200 local PDFs indexed · 1.8s · 0 bytes to cloud",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    Icon: MessageCircle,
    status: "Running locally · 24×7",
    offline: false,
    promptLabel: "Incoming · 9:42 PM",
    prompt: "Hi, is there a morning consultation slot available tomorrow? What are the charges?",
    answer: (
      <>
        <strong>Morning slots open at 10:30 AM and 11:45 AM.</strong> Consultation fee is ₹800. Reply{" "}
        <strong>1</strong> or <strong>2</strong> and I&apos;ll confirm your booking right away.
      </>
    ),
    meta: "Replied in 11s · English & Hinglish · Records stay in-house",
  },
  {
    id: "briefing",
    label: "Briefing",
    Icon: CalendarClock,
    status: "Internet: OFF · Scheduled",
    offline: true,
    promptLabel: "Automated · 8:00 AM daily",
    prompt: "Morning summary for leadership",
    answer: (
      <>
        <strong>3 items need attention today:</strong>
        <ul>
          <li>2 overdue client invoices flagged (₹4.2L total)</li>
          <li>3 vendor quotes compared and saved in /Purchasing</li>
          <li>5 new contracts indexed overnight, ready to query</li>
        </ul>
      </>
    ),
    meta: "Scheduled agent · ₹0 token cost · Runs on your network",
  },
];

export function HeroWorkspace() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    const timer = window.setInterval(() => setActive((i) => (i + 1) % EXAMPLES.length), 6500);
    return () => window.clearInterval(timer);
  }, [auto]);

  const item = EXAMPLES[active];

  return (
    <div className="mk-hero-console-wrap">
      <div className="mk-window mk-hero-console">
        <div className="mk-window-bar">
          <span className="mk-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="mk-mono">Sphere AI</span>
          <span className="mk-window-status mk-mono">
            {item.offline ? <WifiOff size={12} /> : <Lock size={12} />} {item.status}
          </span>
        </div>

        <div className="mk-console-tabs" role="tablist" aria-label="Live AI workflow examples">
          {EXAMPLES.map((ex, i) => (
            <button
              key={ex.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              className="mk-console-tab"
              onClick={() => {
                setActive(i);
                setAuto(false);
              }}
            >
              <ex.Icon size={14} aria-hidden="true" />
              {ex.label}
            </button>
          ))}
        </div>

        <div className="mk-window-body" key={item.id}>
          <div className="mk-console-meta mk-mono">{item.promptLabel}</div>
          <div className="mk-msg-user">{item.prompt}</div>
          <div className="mk-msg-ai">
            {item.answer}
            <div>
              <span className="mk-msg-src mk-mono">
                <Lock size={11} aria-hidden="true" /> {item.meta}
              </span>
            </div>
          </div>
        </div>
      </div>

      <p className="mk-console-caption mk-mono">
        Runs on your existing servers or SphereX hardware · Gemma · Llama · Qwen · Mistral
      </p>
    </div>
  );
}

