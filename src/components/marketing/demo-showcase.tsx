"use client";

// ============================================================================
// Interactive product demo — tabbed example workflows running locally on SphereX.
// Auto-advances until the visitor picks a tab themselves.
// ============================================================================

import { useEffect, useState } from "react";
import { CalendarClock, FileText, Globe, Lock, MessageCircle, WifiOff } from "lucide-react";

type Demo = {
  id: string;
  title: string;
  desc: string;
  Icon: typeof FileText;
  offline: boolean;
  question: string;
  answer: React.ReactNode;
  source: string;
};

const DEMOS: Demo[] = [
  {
    id: "docs",
    title: "Ask your documents",
    desc: "Plain-English and Hinglish answers from your own files, with exact citations.",
    Icon: FileText,
    offline: true,
    question: "What's our payment-terms and late-fee clause across all active vendor agreements?",
    answer: (
      <>
        <strong>Across 12 active vendor agreements:</strong>
        <ul>
          <li>Standard terms: Net 30 days (9 contracts), Net 45 days (3 contracts)</li>
          <li>2 agreements include a 1.5% monthly late-payment penalty</li>
          <li>Highest renewal exposure: Apex-Supply-MSA.pdf (auto-renews 15 May)</li>
        </ul>
      </>
    ),
    source: "Cited from /Contracts/2025 · 4 files · 0 bytes sent to cloud",
  },
  {
    id: "whatsapp",
    title: "24×7 WhatsApp receptionist",
    desc: "Answer enquiries, share pricing, book slots and send reminders automatically.",
    Icon: MessageCircle,
    offline: false,
    question: "Kal subah 10 baje appointment mil sakti hai? Consultation fees kitni hai?",
    answer: (
      <>
        <strong>Ji bilkul — 10:15 AM aur 11:00 AM slots available hain.</strong>
        <ul>
          <li>Consultation fee: ₹800</li>
          <li>Location: Indiranagar branch (parking available)</li>
          <li>Confirm karne ke liye 10:15 ya 11:00 reply karein</li>
        </ul>
      </>
    ),
    source: "WhatsApp Business · Replied in 11s · Patient history stays local",
  },
  {
    id: "briefing",
    title: "Scheduled daily briefings",
    desc: "Agents that monitor your folders, invoices and calendars while you sleep.",
    Icon: CalendarClock,
    offline: true,
    question: "Every weekday at 8:00 AM, send me a summary of overdue follow-ups and updated files.",
    answer: (
      <>
        <strong>Scheduled for weekdays at 8:00 AM.</strong> Today&apos;s summary:
        <ul>
          <li>4 client follow-ups due today — 2 waiting on revised quotes</li>
          <li>₹3.8L in invoices past 30 days (summary sheet attached)</li>
          <li>6 files updated overnight across /Accounts and /Legal</li>
        </ul>
      </>
    ),
    source: "Automated schedule · Processed locally · ₹0 token fees",
  },
  {
    id: "research",
    title: "Autonomous web research",
    desc: "A browser agent that visits sites, compares vendors and saves structured reports.",
    Icon: Globe,
    offline: false,
    question: "Compare pricing, SLA and warranty terms for the 3 shortlisted industrial UPS vendors.",
    answer: (
      <>
        <strong>Reviewed 9 product &amp; SLA pages across 3 vendors:</strong>
        <ul>
          <li>Vendor A — ₹1.45L, 1-year carry-in warranty</li>
          <li>Vendor B — ₹1.58L, 3-year on-site replacement SLA</li>
          <li>Vendor C — ₹1.52L, excludes battery pack after year 1</li>
        </ul>
        Recommendation: Vendor B for lowest 3-year total cost.
      </>
    ),
    source: "Report saved to /Purchasing/UPS-Comparison.md",
  },
];

export function DemoShowcase() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    const t = window.setInterval(() => setActive((i) => (i + 1) % DEMOS.length), 7000);
    return () => window.clearInterval(t);
  }, [auto]);

  const demo = DEMOS[active];

  return (
    <div className="mk-demo">
      <div className="mk-demo-tabs" role="tablist" aria-label="SphereX examples">
        {DEMOS.map((d, i) => (
          <button
            key={d.id}
            type="button"
            role="tab"
            id={`demo-tab-${d.id}`}
            aria-selected={i === active}
            aria-controls="demo-panel"
            className="mk-demo-tab"
            onClick={() => {
              setActive(i);
              setAuto(false);
            }}
          >
            <span className="mk-icon">
              <d.Icon size={20} />
            </span>
            <span className="mk-demo-tab-text">
              <strong>{d.title}</strong>
              <span>{d.desc}</span>
            </span>
          </button>
        ))}
      </div>

      <div>
        <div className="mk-window" id="demo-panel" role="tabpanel" aria-labelledby={`demo-tab-${demo.id}`}>
          <div className="mk-window-bar">
            <span className="mk-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="mk-mono">Sphere AI</span>
            <span className="mk-window-status mk-mono">
              {demo.offline ? <WifiOff size={12} /> : <Lock size={12} />}{" "}
              {demo.offline ? "Internet: OFF · Local" : "Running locally"}
            </span>
          </div>
          <div className="mk-window-body mk-demo-panel" key={demo.id}>
            <div className="mk-msg-user">{demo.question}</div>
            <div className="mk-msg-ai">
              {demo.answer}
              <div>
                <span className="mk-msg-src mk-mono">
                  <FileText size={12} /> {demo.source}
                </span>
              </div>
            </div>
          </div>
        </div>
        <p className="mk-demo-note">Illustrative workflow examples. We run live offline demos on documents like yours.</p>
      </div>
    </div>
  );
}
