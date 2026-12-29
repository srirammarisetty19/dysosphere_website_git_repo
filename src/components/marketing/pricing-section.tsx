"use client";

// ============================================================================
// India-Optimized Pricing Section (Option A):
// 1. Two-speed refundable 30-day pilot banner (₹25K software / ₹50K hardware)
// 2. 3-bar visual cost anchor infographic (Cloud AI vs 1 Junior Hire vs SphereX)
// 3. Monthly / EMI ⇄ Own Outright (CapEx) toggle (default: Monthly OpEx)
// 4. 3 clear tiers + India trust strip (Unlimited users · ₹0 tokens · 18% GST ITC)
// ============================================================================

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, BadgeCheck, Check, Layers, Server, ShieldCheck, Wallet } from "lucide-react";
import { GET_STARTED_HREF } from "./site";

type BillingMode = "monthly" | "outright";

export function PricingSection() {
  const [billing, setBilling] = useState<BillingMode>("monthly");
  const isOutright = billing === "outright";

  return (
    <div className="mk-pricing-wrap">
      {/* ── 1. Two-Speed Refundable 30-Day Pilot Banner ─────────────────── */}
      <div className="mk-pilot-banner">
        <div className="mk-pilot-copy" style={{ flex: 1 }}>
          <span className="mk-pill">
            <span className="mk-pill-dot" aria-hidden="true" /> Start here · 100% credit or refund
          </span>
          <h3 className="mk-h2" style={{ fontSize: "clamp(1.45rem, 2.6vw, 2rem)", marginTop: 12 }}>
            30-Day Office Pilot <span className="mk-grad">(from ₹25,000)</span>
          </h3>

          <div className="mk-pilot-dual" aria-label="Pilot pricing options">
            <div className="mk-pilot-opt">
              <span className="mk-mono mk-dim">On your hardware</span>
              <strong>₹25,000</strong>
            </div>
            <div className="mk-pilot-opt mk-pilot-opt-hw">
              <span className="mk-mono mk-dim">With our office hardware</span>
              <strong>₹50,000</strong>
            </div>
          </div>

          <div className="mk-pilot-flow" aria-label="3-step pilot guarantee">
            <span className="mk-pilot-chip">
              <em className="mk-mono">1</em> Install &amp; wire 1 workflow
            </span>
            <ArrowRight size={14} className="mk-pilot-arr" aria-hidden="true" />
            <span className="mk-pilot-chip">
              <em className="mk-mono">2</em> Measure 3 written KPIs
            </span>
            <ArrowRight size={14} className="mk-pilot-arr" aria-hidden="true" />
            <span className="mk-pilot-chip mk-pilot-chip-ok">
              <em className="mk-mono">3</em> 100% credited · or 100% refund + wipe
            </span>
          </div>
        </div>

        <div className="mk-pilot-action">
          <Link
            href={`${GET_STARTED_HREF}?plan=pilot`}
            className="mk-btn mk-btn-primary mk-btn-lg"
            id="pricing-pilot"
          >
            Start a 30-day pilot <ArrowRight size={16} className="mk-arrow" />
          </Link>
          <span className="mk-dim" style={{ fontSize: "0.8rem" }}>
            + 18% GST · Bengaluru &amp; Mumbai on-site
          </span>
        </div>
      </div>

      {/* ── 2. Monthly / EMI ⇄ Own Outright (CapEx) Toggle ──────────────── */}
      <div className="mk-pricing-toggle-wrap">
        <div className="mk-mode-bar" role="tablist" aria-label="Payment model">
          <button
            type="button"
            role="tab"
            aria-selected={!isOutright}
            className="mk-mode-btn"
            id="pricing-mode-monthly"
            onClick={() => setBilling("monthly")}
          >
            <Wallet size={15} aria-hidden="true" />
            <span>Monthly / EMI</span>
            <em className="mk-mono">Zero upfront CapEx</em>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isOutright}
            className="mk-mode-btn"
            id="pricing-mode-outright"
            onClick={() => setBilling("outright")}
          >
            <Server size={15} aria-hidden="true" />
            <span>Own Outright</span>
            <em className="mk-mono">100% CapEx asset</em>
          </button>
        </div>
      </div>

      {/* ── 3. Three Clear Pricing Tiers ────────────────────────────────── */}
      <div className="mk-pricing-grid" aria-live="polite">
        <article className="mk-card mk-price-card mk-spotlight">
          <div className="mk-price-top">
            <span className="mk-icon">
              <Layers size={20} />
            </span>
            <h3 className="mk-h3">Software + Harness</h3>
            <p className="mk-dim">On your existing server or workstation.</p>
          </div>
          <div className="mk-price-fig">
            <span className="mk-price-from">From</span>
            <strong>{isOutright ? "₹1.95L" : "₹19,500"}</strong>
            <span className="mk-price-unit">{isOutright ? "/ yr" : "/ mo"}</span>
          </div>
          <p className="mk-price-sub">
            {isOutright ? "Annual license (saves ~17%) · + setup & GST" : "+ one-time setup & GST · 15% off annual"}
          </p>
          <ul className="mk-checks">
            <li>
              <Check size={16} /> Unlimited office users · ₹0 token bills
            </li>
            <li>
              <Check size={16} /> Mac Studio, RTX or Linux server
            </li>
            <li>
              <Check size={16} /> SphereX OS, vault, agents &amp; local SLA
            </li>
          </ul>
          <div className="mk-price-cta">
            <Link
              href={`${GET_STARTED_HREF}?path=software`}
              className="mk-btn mk-btn-secondary mk-btn-md"
              id="pricing-software"
            >
              Get a quote <ArrowRight size={15} className="mk-arrow" />
            </Link>
          </div>
        </article>

        <article className="mk-card mk-price-card mk-price-card-featured mk-spotlight">
          <div className="mk-price-top">
            <div className="mk-stack-head">
              <span className="mk-icon">
                <Server size={20} />
              </span>
              <span className="mk-tag mk-mono">Most popular</span>
            </div>
            <h3 className="mk-h3">Full Stack</h3>
            <p className="mk-dim">Hardware + software + managed SLA.</p>
          </div>
          <div className="mk-price-fig">
            <span className="mk-price-from">From</span>
            <strong>{isOutright ? "₹4.95L" : "₹39,000"}</strong>
            <span className="mk-price-unit">{isOutright ? "one-time" : "/ mo"}</span>
          </div>
          <p className="mk-price-sub">
            {isOutright
              ? "+ ₹15,000/mo AMC & upgrades · Base unit · + GST"
              : "EMI / lease-to-own · Base office unit · + GST"}
          </p>
          <ul className="mk-checks">
            <li>
              <Check size={16} /> Unlimited office users · ₹0 token bills
            </li>
            <li>
              <Check size={16} /> {isOutright ? "100% hardware ownership + on-site install" : "Dedicated office hardware + swap warranty"}
            </li>
            <li>
              <Check size={16} /> Staff training, 24×7 agents &amp; upgrades
            </li>
          </ul>
          <div className="mk-price-cta">
            <Link
              href={`${GET_STARTED_HREF}?path=full-stack`}
              className="mk-btn mk-btn-primary mk-btn-md"
              id="pricing-fullstack"
            >
              {isOutright ? "Request outright quote" : "Get a quote"} <ArrowRight size={15} className="mk-arrow" />
            </Link>
          </div>
        </article>

        <article className="mk-card mk-price-card mk-spotlight">
          <div className="mk-price-top">
            <span className="mk-icon">
              <ShieldCheck size={20} />
            </span>
            <h3 className="mk-h3">Custom AI &amp; Multi-Site</h3>
            <p className="mk-dim">Hospitals, multi-branch &amp; custom ML.</p>
          </div>
          <div className="mk-price-fig">
            <strong>Custom</strong>
          </div>
          <p className="mk-price-sub">Scoped to users, GPUs, custom models &amp; links</p>
          <ul className="mk-checks">
            <li>
              <Check size={16} /> 50–500+ users &amp; multi-GPU clusters
            </li>
            <li>
              <Check size={16} /> Custom AI (ML) models &amp; ERP/EMR links
            </li>
            <li>
              <Check size={16} /> Air-gapped setup &amp; DPDP review
            </li>
          </ul>
          <div className="mk-price-cta">
            <Link
              href={`${GET_STARTED_HREF}?path=full-stack&plan=custom`}
              className="mk-btn mk-btn-secondary mk-btn-md"
              id="pricing-custom"
            >
              Talk to us <ArrowRight size={15} className="mk-arrow" />
            </Link>
          </div>
        </article>
      </div>

      {/* ── 4. India Buyer Trust Strip ──────────────────────────────────── */}
      <div className="mk-india-trust mk-mono">
        <span>
          <BadgeCheck size={13} aria-hidden="true" /> Unlimited office users
        </span>
        <span>
          <BadgeCheck size={13} aria-hidden="true" /> ₹0 token bills
        </span>
        <span>
          <BadgeCheck size={13} aria-hidden="true" /> 18% GST invoice (100% ITC)
        </span>
        <span>
          <BadgeCheck size={13} aria-hidden="true" /> NEFT · UPI · Bank EMI
        </span>
      </div>

      {/* ── 5. 3-Bar Visual Cost Anchor Infographic (Zero Paragraphs) ───── */}
      <div className="mk-cost-anchor" aria-label="Monthly cost comparison in India">
        <div className="mk-cost-anchor-head">
          <span className="mk-mono mk-dim">INDIA MONTHLY COST COMPARISON · WHOLE OFFICE</span>
          <span className="mk-mono" style={{ color: "var(--mk-green)" }}>
            Unlimited users · ₹0 token bills
          </span>
        </div>

        <div className="mk-anchor-bars">
          <div className="mk-anchor-row">
            <div className="mk-anchor-meta">
              <strong>20 Cloud AI Seats (ChatGPT / Copilot)</strong>
              <span className="mk-mono mk-dim">~₹42,000+ / mo forever · Data leaves office</span>
            </div>
            <div className="mk-anchor-track">
              <span className="mk-anchor-fill mk-anchor-fill-bad" style={{ width: "86%" }} />
            </div>
          </div>

          <div className="mk-anchor-row">
            <div className="mk-anchor-meta">
              <strong>1 Junior Analyst / Ops Hire (BLR / MUM)</strong>
              <span className="mk-mono mk-dim">₹35,000 – ₹55,000 / mo · 9-to-6 only</span>
            </div>
            <div className="mk-anchor-track">
              <span className="mk-anchor-fill mk-anchor-fill-warn" style={{ width: "92%" }} />
            </div>
          </div>

          <div className="mk-anchor-row mk-anchor-row-win">
            <div className="mk-anchor-meta">
              <strong>DysoSphere (Whole Office, 24×7 Local AI)</strong>
              <span className="mk-mono" style={{ color: "var(--mk-green)" }}>
                From ₹19.5K / mo (software) · ₹39K / mo (full stack)
              </span>
            </div>
            <div className="mk-anchor-track">
              <span className="mk-anchor-fill mk-anchor-fill-good" style={{ width: "44%" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

