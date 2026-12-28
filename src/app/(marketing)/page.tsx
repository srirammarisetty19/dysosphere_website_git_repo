// ============================================================================
// Homepage — infographic-first, low-verbosity dark Linear/Vercel/RouterPlus
// layout (guided by NN/g's 28% scanning rule & visible Bento industry cards):
//
// 1. Hero + Live Unplug-Internet Data-Flow Canvas
// 2. Trust Strip (Bharat AI 2026 · Bengaluru & Mumbai · Open Models · DPDP)
// 3. Built for Real Work (#use-cases) — 4-Tab Interactive Canvas Stage
// 4. Industry Blueprints (#industries) — Visible 2×2 Infographic Grid
//    (Clinics · Law & CA Firms · Hospitals · Your Industry)
// 5. Full Stack vs Software + Harness (#platform) + Connected 01→04 Timeline
// 6. Live ₹ ROI Calculator + 3-Step Pilot Strip + Hybrid Pricing (#pricing)
// 7. DPDP 60-Second Self-Check + 5 Concise FAQs (#faq) + ASCII CTA Band
// ============================================================================

import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Layers,
  Lock,
  Server,
  ShieldCheck,
} from "lucide-react";
import {
  BookDemoButton,
  CtaBand,
  Faq,
  GetStartedButton,
  SectionHead,
  VideoSlot,
  type FaqItem,
} from "@/components/marketing/blocks";
import { BuiltStage } from "@/components/marketing/built-stage";
import { DpdpCheckTrigger } from "@/components/marketing/dpdp-check-modal";
import { HeroFlowCanvas } from "@/components/marketing/hero-flow-canvas";
import { IndustryGrid } from "@/components/marketing/industry-grid";
import { RoiCalculator } from "@/components/marketing/roi-calculator";
import { StackSwitcher } from "@/components/marketing/stack-switcher";
import {
  CITIES_LABEL,
  CONTACT_EMAIL,
  EVENT_PROOF_LABEL,
  GET_STARTED_HREF,
  SITE_URL,
  VIDEO_URLS,
} from "@/components/marketing/site";

export const metadata: Metadata = {
  title: { absolute: "DysoSphere | Full-Stack Private AI for Your Business" },
  alternates: { canonical: "/" },
};

const TIMELINE = [
  { num: "01", time: "1 day", title: "Scope", body: "Share workflows, team size & hardware." },
  { num: "02", time: "15 min", title: "Offline demo", body: "See SphereX live with internet unplugged." },
  { num: "03", time: "30 days", title: "Office pilot", body: "1 live workflow + 3 written KPIs." },
  { num: "04", time: "Ongoing", title: "Go live", body: "Software-only, lease, or own outright." },
];

const FAQ: FaqItem[] = [
  {
    q: "What's the catch with the 30-day pilot?",
    a: "None. We sign 3 measurable pass/fail KPIs upfront (from ₹50,000 + GST). Hit them and 100% is credited; miss them and we wipe your data with a signed certificate and refund 100% within 7 days.",
  },
  {
    q: "Can we buy just the software + harness for our own hardware?",
    a: (
      <>
        Yes. We deploy SphereX OS, our agent harness and custom workflows directly on your Mac Studio, RTX workstation
        or Linux server (from ₹25,000/mo + setup).{" "}
        <Link href={`${GET_STARTED_HREF}?path=software`} className="mk-link">
          Request software + harness <ArrowRight size={14} />
        </Link>
      </>
    ),
  },
  {
    q: "How is this different from ChatGPT Team or cloud AI?",
    a: "Cloud AI uploads sensitive files to external servers, charges per seat and per token, and cannot continuously index local scans or run 24×7 WhatsApp reception. SphereX keeps 100% of inference in-house with ₹0 token bills.",
  },
  {
    q: "How does DysoSphere help with India's DPDP Act (May 2027)?",
    a: (
      <>
        Under DPDP Section 8(1), you stay accountable as Data Fiduciary for vendor processing. Keeping files and AI
        inference inside your office eliminates external AI transfers and enables clean erasure on request.{" "}
        <Link href="/security" className="mk-link">
          Security details <ArrowRight size={14} />
        </Link>
      </>
    ),
  },
  {
    q: "What if the hardware fails, or what if DysoSphere shuts down?",
    a: "SLA and lease plans include replacement hardware and immutable snapshots. SphereX runs standard Linux, PostgreSQL and open models (Gemma, Llama, Qwen, Mistral) with no cloud tether, so your setup keeps working offline and you always own your files.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "DysoSphere",
      url: SITE_URL,
      logo: `${SITE_URL}/images/DS.svg`,
      email: CONTACT_EMAIL,
      areaServed: "IN",
      description:
        "Full-stack private AI for businesses: software, agent harness, custom AI workflows and optional on-premise hardware.",
    },
    {
      "@type": "SoftwareApplication",
      name: "SphereX by DysoSphere",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Linux",
      description:
        "Full-stack private AI platform and agent harness for clinics, law firms, hospitals and data-sensitive businesses, deployed on your hardware or ours.",
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ── 1. Hero + Live Unplug-Internet Data-Flow Canvas ─────────────── */}
      <section className="mk-hero" aria-labelledby="hero-title">
        <div className="mk-container mk-hero-grid">
          <div className="mk-hero-copy">
            <span className="mk-pill">
              <span className="mk-pill-dot" aria-hidden="true" /> Full-stack private AI · {CITIES_LABEL}
            </span>
            <h1 className="mk-h1" id="hero-title">
              Your own AI team, <span className="mk-grad">working inside your office.</span>
            </h1>
            <p className="mk-lead">
              Run private AI agents on your own server or hardware we install in your office. Your files stay on your
              network, and you never pay per-token cloud bills.
            </p>
            <div className="mk-actions">
              <GetStartedButton label="Get started" href={GET_STARTED_HREF} id="hero-get-started" />
              <BookDemoButton label="Book a demo" variant="secondary" id="hero-book-demo" />
            </div>
            <div className="mk-hero-micro">
              <span>
                <Check size={15} /> Software-only or full stack
              </span>
              <span>
                <Check size={15} /> Works offline
              </span>
              <span>
                <Check size={15} /> 30-day refundable pilot
              </span>
            </div>
          </div>

          <HeroFlowCanvas />
        </div>
      </section>

      {/* ── 2. Trust Strip ──────────────────────────────────────────────── */}
      <section className="mk-proof" aria-label="Technology and credentials">
        <div className="mk-container mk-proof-inner">
          <p className="mk-proof-label">{EVENT_PROOF_LABEL} · Open-model stack</p>
          <div className="mk-proof-items">
            <span>Gemma</span>
            <span>Llama</span>
            <span>Qwen</span>
            <span>Mistral</span>
            <span>
              <Lock size={15} /> AES-256
            </span>
            <span>
              <BadgeCheck size={15} /> India DPDP Ready
            </span>
          </div>
        </div>
      </section>

      {/* ── 3. Interactive Product Visual Stage ─────────────────────────── */}
      <section
        className="mk-section"
        id="use-cases"
        aria-labelledby="use-cases-title"
        style={{ scrollMarginTop: 72 }}
      >
        <div className="mk-container">
          <SectionHead
            eyebrow="What it runs"
            title={<span id="use-cases-title">What SphereX runs inside your office.</span>}
            lead="Select any workflow below to inspect how it works on your network."
          />
          <BuiltStage />
          <VideoSlot url={VIDEO_URLS.overview} title="DysoSphere offline AI demo" />
        </div>
      </section>

      {/* ── 4. Visible 2×2 Industry Infographic Grid ────────────────────── */}
      <section
        className="mk-section mk-section-alt"
        id="industries"
        aria-labelledby="industries-title"
        style={{ scrollMarginTop: 72 }}
      >
        <div className="mk-container">
          <SectionHead
            eyebrow="Industry examples"
            title={<span id="industries-title">Clinics, law firms, hospitals, and teams like yours.</span>}
            lead="Pre-configured local workflows matched to your documents, channels and privacy rules."
          />
          <IndustryGrid />
        </div>
      </section>

      {/* ── 5. Interactive Stack Switcher + Connected 01→04 Timeline ────── */}
      <section className="mk-section" id="platform" aria-labelledby="platform-title" style={{ scrollMarginTop: 72 }}>
        <div className="mk-container">
          <SectionHead
            eyebrow="Full-stack AI solution"
            title={<span id="platform-title">Full stack, or just the part you need.</span>}
            lead="Bring your own server for Software + Harness, or have us install the hardware too."
          />

          <StackSwitcher />

          {/* Connected 01 → 04 horizontal timeline infographic */}
          <div className="mk-how-inline" id="how-it-works" style={{ scrollMarginTop: 88 }}>
            <div className="mk-how-inline-head">
              <p className="mk-eyebrow" style={{ marginBottom: 6 }}>
                How it works
              </p>
              <h2 className="mk-h3" style={{ fontSize: "clamp(1.45rem, 2.5vw, 1.9rem)" }}>
                From first call to live office pilot.
              </h2>
            </div>

            <ol className="mk-timeline">
              {TIMELINE.map((step, idx) => (
                <li key={step.num} className="mk-tl-item mk-spotlight">
                  <div className="mk-tl-top">
                    <span className="mk-step-mono mk-mono">{step.num}</span>
                    <span className="mk-tl-time mk-mono">{step.time}</span>
                  </div>
                  <h3 className="mk-h3">{step.title}</h3>
                  <p>{step.body}</p>
                  {idx < TIMELINE.length - 1 && (
                    <span className="mk-tl-connector" aria-hidden="true">
                      <ArrowRight size={15} />
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── 6. Live ₹ ROI Calculator + 3-Step Pilot + Hybrid Pricing ────── */}
      <section
        className="mk-section mk-section-alt"
        id="pricing"
        aria-labelledby="pricing-title"
        style={{ scrollMarginTop: 72 }}
      >
        <div className="mk-container">
          <SectionHead
            eyebrow="Pricing & ROI"
            title={<span id="pricing-title">Start with a 30-day pilot. Scale when you&apos;re ready.</span>}
            lead="No per-token AI bills. All prices exclude GST."
          />

          <RoiCalculator />

          {/* Visual 3-step Refundable Pilot Banner */}
          <div className="mk-pilot-banner" style={{ marginTop: 28 }}>
            <div className="mk-pilot-copy" style={{ flex: 1 }}>
              <span className="mk-pill">
                <span className="mk-pill-dot" aria-hidden="true" /> Start here · Refund guaranteed
              </span>
              <h3 className="mk-h2" style={{ fontSize: "clamp(1.5rem, 2.7vw, 2.05rem)", marginTop: 12 }}>
                30-Day Office Pilot <span className="mk-grad">(from ₹50,000)</span>
              </h3>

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
                  <em className="mk-mono">3</em> 100% credit · or 100% refund + wipe
                </span>
              </div>
            </div>

            <div className="mk-pilot-action">
              <GetStartedButton label="Start a pilot" href={`${GET_STARTED_HREF}?plan=pilot`} id="pricing-pilot" />
              <span className="mk-dim" style={{ fontSize: "0.8rem" }}>
                + GST · Bengaluru &amp; Mumbai on-site
              </span>
            </div>
          </div>

          {/* Compact 3 Tier Cards */}
          <div className="mk-pricing-grid">
            <article className="mk-card mk-price-card mk-spotlight">
              <div className="mk-price-top">
                <span className="mk-icon">
                  <Layers size={20} />
                </span>
                <h3 className="mk-h3">Software + Harness</h3>
                <p className="mk-dim">On your existing hardware.</p>
              </div>
              <div className="mk-price-fig">
                <span className="mk-price-from">From</span>
                <strong>₹25,000</strong>
                <span className="mk-price-unit">/ mo</span>
              </div>
              <p className="mk-price-sub">+ setup &amp; GST</p>
              <ul className="mk-checks">
                <li>
                  <Check size={16} /> Mac Studio, RTX or Linux server
                </li>
                <li>
                  <Check size={16} /> SphereX OS, vault &amp; agents
                </li>
                <li>
                  <Check size={16} /> Model upgrades &amp; local SLA
                </li>
              </ul>
              <div className="mk-price-cta">
                <GetStartedButton
                  label="Get a quote"
                  href={`${GET_STARTED_HREF}?path=software`}
                  variant="secondary"
                  size="md"
                  id="pricing-software"
                />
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
                <strong>₹45,000</strong>
                <span className="mk-price-unit">/ mo</span>
              </div>
              <p className="mk-price-sub">Lease-to-own, or own outright · + GST</p>
              <ul className="mk-checks">
                <li>
                  <Check size={16} /> Dedicated hardware in your office
                </li>
                <li>
                  <Check size={16} /> On-site install &amp; staff training
                </li>
                <li>
                  <Check size={16} /> 24×7 agents, SLA &amp; warranty
                </li>
              </ul>
              <div className="mk-price-cta">
                <GetStartedButton
                  label="Get a quote"
                  href={`${GET_STARTED_HREF}?path=full-stack`}
                  variant="primary"
                  size="md"
                  id="pricing-fullstack"
                />
              </div>
            </article>

            <article className="mk-card mk-price-card mk-spotlight">
              <div className="mk-price-top">
                <span className="mk-icon">
                  <ShieldCheck size={20} />
                </span>
                <h3 className="mk-h3">Custom &amp; Multi-Site</h3>
                <p className="mk-dim">Hospitals, branches &amp; air-gapped teams.</p>
              </div>
              <div className="mk-price-fig">
                <strong>Custom</strong>
              </div>
              <p className="mk-price-sub">Scoped to team size &amp; integrations</p>
              <ul className="mk-checks">
                <li>
                  <Check size={16} /> 50–500+ users &amp; multi-TB vaults
                </li>
                <li>
                  <Check size={16} /> ERP, EMR &amp; CRM integrations
                </li>
                <li>
                  <Check size={16} /> Priority engineering &amp; DPDP review
                </li>
              </ul>
              <div className="mk-price-cta">
                <GetStartedButton
                  label="Talk to us"
                  href={`${GET_STARTED_HREF}?path=full-stack&plan=custom`}
                  variant="secondary"
                  size="md"
                  id="pricing-custom"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── 7. DPDP 60-Second Check + 5 Sharp FAQs ──────────────────────── */}
      <section className="mk-section" id="faq" aria-label="Privacy check and FAQ">
        <div className="mk-container">
          <div className="mk-dpdp-strip">
            <div>
              <p className="mk-eyebrow" style={{ marginBottom: 8 }}>
                India DPDP Act · 13 May 2027 · Sec. 8(1)
              </p>
              <h2 className="mk-h3" style={{ fontSize: "clamp(1.3rem, 2.4vw, 1.7rem)" }}>
                Score your team&apos;s AI privacy readiness in 60 seconds.
              </h2>
              <p className="mk-muted" style={{ marginTop: 6, fontSize: "0.94rem" }}>
                5 quick questions with an instant 0 to 100 score. No email required.
              </p>
            </div>
            <div className="mk-dpdp-strip-actions">
              <DpdpCheckTrigger variant="primary" id="home-dpdp-check" />
              <Link href="/security" className="mk-link" style={{ fontSize: "0.9rem" }}>
                Security architecture <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div style={{ marginTop: "clamp(52px, 6vw, 76px)" }}>
            <Faq items={FAQ} />
          </div>
        </div>
      </section>

      {/* ── 8. Final CTA with Interactive ASCII Hover Canvas ────────────── */}
      <CtaBand
        title="Talk to us about your AI needs."
        lead="Software + harness on your server, or hardware installed in your office. We reply within one business day."
      />
    </>
  );
}
