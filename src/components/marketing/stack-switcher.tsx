"use client";

// ============================================================================
// Element 3 — Interactive "Choose Your Stack" Architecture Switcher (#platform).
// Lets visitors toggle live between Software + Harness (on their hardware) and
// Full Stack (turnkey hardware + OS + agents + managed support), and inspect
// any of the 4 layers directly.
// ============================================================================

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Bot, Check, Cpu, Layers, Server, Wrench } from "lucide-react";
import { GET_STARTED_HREF } from "./site";

type Mode = "software" | "full-stack";

const LAYERS = [
  {
    num: "04",
    Icon: Wrench,
    title: "Managed service & SLA",
    details: ["Workflow setup", "Staff onboarding", "Model upgrades & SLA"],
    fullOnly: false,
  },
  {
    num: "03",
    Icon: Bot,
    title: "AI agents & workflows",
    details: ["Multi-step agents", "Custom AI (ML) tools", "1-click approvals", "WhatsApp & ERP"],
    fullOnly: false,
  },
  {
    num: "02",
    Icon: Layers,
    title: "SphereX OS & harness",
    details: ["Open + custom AI (ML)", "AES-256 vault", "Per-user RBAC"],
    fullOnly: false,
  },
  {
    num: "01",
    Icon: Cpu,
    title: "Private office hardware",
    details: ["Dedicated local GPU", "Redundant storage", "Hardware swap SLA"],
    softwareDetails: ["Mac Studio", "RTX workstation", "Linux server"],
    fullOnly: true,
  },
] as const;

const MODE_META: Record<
  Mode,
  {
    badge: string;
    title: string;
    price: string;
    priceNote: string;
    timeline: string;
    bullets: string[];
    ctaLabel: string;
    ctaHref: string;
  }
> = {
  software: {
    badge: "Layers 02 – 04 · Your hardware",
    title: "Software + Harness",
    price: "From ₹19,500 / mo",
    priceNote: "+ setup & GST · ₹1.95L/yr annual · Unlimited users",
    timeline: "Live in 3 – 5 days",
    bullets: [
      "Runs on your Mac Studio, RTX or Linux server",
      "₹25,000 refundable 30-day pilot",
      "SphereX OS, vault & 24×7 multi-step agents",
      "Model updates, unlimited users & local SLA",
    ],
    ctaLabel: "Request software + harness",
    ctaHref: `${GET_STARTED_HREF}?path=software`,
  },
  "full-stack": {
    badge: "Layers 01 – 04 · Hardware included",
    title: "Full Stack",
    price: "From ₹39,000 / mo",
    priceNote: "EMI / lease, or own from ₹4.95L + ₹15K/mo AMC · + GST",
    timeline: "30-day pilot available",
    bullets: [
      "Dedicated AI hardware installed in-office",
      "On-site setup (Bengaluru & Mumbai)",
      "₹50,000 refundable 30-day hardware pilot",
      "Unlimited users + replacement swap warranty",
    ],
    ctaLabel: "Request full stack",
    ctaHref: `${GET_STARTED_HREF}?path=full-stack`,
  },
};

export function StackSwitcher() {
  const [mode, setMode] = useState<Mode>("full-stack");
  const [focusedLayer, setFocusedLayer] = useState<string>("02");
  const meta = MODE_META[mode];

  return (
    <div className="mk-switcher-wrap">
      <div className="mk-mode-bar" role="tablist" aria-label="Deployment model">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "software"}
          className="mk-mode-btn"
          id="stack-mode-software"
          onClick={() => setMode("software")}
        >
          <Layers size={15} aria-hidden="true" />
          <span>Software + Harness</span>
          <em className="mk-mono">Your hardware</em>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "full-stack"}
          className="mk-mode-btn"
          id="stack-mode-fullstack"
          onClick={() => setMode("full-stack")}
        >
          <Server size={15} aria-hidden="true" />
          <span>Full Stack</span>
          <em className="mk-mono">All-in-one</em>
        </button>
      </div>

      <div className="mk-stack-grid">
        <div className="mk-stack-layers" aria-label="Interactive four-layer DysoSphere architecture">
          {LAYERS.map((layer) => {
            const isSelected = focusedLayer === layer.num;
            const isClientProvided = layer.fullOnly && mode === "software";
            const chips = isClientProvided && "softwareDetails" in layer ? layer.softwareDetails : layer.details;

            return (
              <button
                key={layer.num}
                type="button"
                className={`mk-stack-layer mk-stack-interactive${isClientProvided ? " mk-stack-layer-hw" : ""}${
                  isSelected ? " mk-stack-layer-active" : ""
                }`}
                aria-expanded={isSelected}
                onClick={() => setFocusedLayer(layer.num)}
              >
                <span className="mk-stack-num mk-mono">{layer.num}</span>
                <span className="mk-icon">
                  <layer.Icon size={18} />
                </span>
                <div className="mk-stack-body">
                  <div className="mk-stack-head">
                    <h3 className="mk-h3">{isClientProvided ? "Your existing hardware" : layer.title}</h3>
                    <span className={`mk-tag mk-mono${isClientProvided ? " mk-tag-dim" : ""}`}>
                      {isClientProvided ? "Client hardware" : "DysoSphere"}
                    </span>
                  </div>
                  <div className="mk-layer-chips">
                    {chips.map((c) => (
                      <span key={c} className="mk-mono">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <aside className="mk-card mk-stack-summary" aria-live="polite">
          <div className="mk-stack-head">
            <span className="mk-tag mk-mono">{meta.badge}</span>
            <span className="mk-mono mk-dim" style={{ fontSize: "0.75rem" }}>
              {meta.timeline}
            </span>
          </div>

          <h3 className="mk-h3" style={{ fontSize: "1.45rem", marginTop: 14 }}>
            {meta.title}
          </h3>

          <div className="mk-stack-price">
            <strong>{meta.price}</strong>
            <span>{meta.priceNote}</span>
          </div>

          <ul className="mk-checks" style={{ marginTop: 18 }}>
            {meta.bullets.map((b) => (
              <li key={b}>
                <Check size={16} /> {b}
              </li>
            ))}
          </ul>

          <div className="mk-actions" style={{ marginTop: 24 }}>
            <Link href={meta.ctaHref} className="mk-btn mk-btn-primary mk-btn-md" style={{ width: "100%" }} id="stack-cta">
              {meta.ctaLabel} <ArrowRight size={16} className="mk-arrow" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

