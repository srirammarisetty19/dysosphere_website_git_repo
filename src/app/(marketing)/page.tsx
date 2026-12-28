// ============================================================================
// Homepage — clean, RouterPlus-inspired layout positioning DysoSphere as a
// full-stack private AI company (software + harness only, or full stack).
//
// Sections:
// 1. Hero ("Your own AI team, working inside your office.") + live local preview
// 2. Proof strip (Bharat AI 2026 · open models · AES-256 · DPDP Ready)
// 3. 4 terse value cards (offline · 0 bytes · ₹0 tokens · done-for-you)
// 4. Generic use cases (+ industry examples inline) & interactive preview
// 5. Full stack vs Software + Harness (#platform)
// 6. How it works 01–04 (#how-it-works)
// 7. Hybrid Pricing in ₹ (#pricing) + concise cloud comparison
// 8. Objection-handling FAQ (#faq)
// 9. Final CTA band
// ============================================================================

import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  CalendarClock,
  Check,
  CloudOff,
  Cpu,
  FileSearch,
  FolderLock,
  Globe,
  IndianRupee,
  Layers,
  Lock,
  MessageCircle,
  Server,
  ShieldCheck,
  Sparkles,
  WifiOff,
  Wrench,
  X,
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
import { DemoShowcase } from "@/components/marketing/demo-showcase";
import { HeroWorkspace } from "@/components/marketing/hero-workspace";
import {
  CITIES_LABEL,
  CONTACT_EMAIL,
  EVENT_PROOF_LABEL,
  GET_STARTED_HREF,
  SITE_URL,
  VIDEO_URLS,
} from "@/components/marketing/site";

export const metadata: Metadata = {
  title: { absolute: "DysoSphere — Full-Stack Private AI for Your Business" },
  alternates: { canonical: "/" },
};

const CORE_VALUES = [
  {
    Icon: WifiOff,
    title: "Works completely offline",
    body: "AI inference, document search and agents run inside your office network. Unplug the internet and it keeps working.",
  },
  {
    Icon: CloudOff,
    title: "0 bytes to the cloud",
    body: "Files, prompts and conversations stay on your premises. Never sent to external model providers or used for training.",
  },
  {
    Icon: IndianRupee,
    title: "₹0 per-token bills",
    body: "Run 24×7 autonomous agents and unlimited team queries without compounding per-seat or per-token cloud bills.",
  },
  {
    Icon: Wrench,
    title: "We set it up and run it",
    body: "Custom workflows, staff onboarding, model upgrades and local support included — no AI engineers to hire.",
  },
];

const USE_CASES = [
  {
    Icon: FileSearch,
    title: "Ask your documents, get cited answers",
    body: "Search thousands of PDFs, scans, spreadsheets and notes in plain English or Hinglish — with the exact page cited.",
    example: "e.g. law & CA firms reviewing contracts and filings, or HR teams querying internal policies",
  },
  {
    Icon: MessageCircle,
    title: "24×7 customer replies on WhatsApp",
    body: "Answer enquiries in seconds, share fees or availability, book slots and send reminders automatically around the clock.",
    example: "e.g. multi-doctor clinics capturing after-hours bookings, or service & retail businesses",
  },
  {
    Icon: CalendarClock,
    title: "Scheduled briefings & reports",
    body: "AI agents read updated files overnight, flag overdue items and send crisp morning summaries to leadership.",
    example: "e.g. operations managers, clinic directors and managing partners",
  },
  {
    Icon: Sparkles,
    title: "Private ChatGPT for your whole team",
    body: "Give every employee fast AI for drafting, summarising and analysis — without confidential data leaving your network.",
    example: "e.g. finance, consulting, legal and product teams",
  },
  {
    Icon: Globe,
    title: "Autonomous web research",
    body: "Browser agents visit vendor sites, circulars or market listings and save structured comparisons straight to your folders.",
    example: "e.g. procurement, sales and compliance teams",
  },
  {
    Icon: FolderLock,
    title: "Encrypted vault & photo search",
    body: "Automatic laptop and phone backup with vision AI that finds manuals, invoices or site photos just by describing them.",
    example: "e.g. manufacturing floors, construction sites and field teams",
  },
];

const STACK_LAYERS = [
  {
    num: "04",
    Icon: Wrench,
    title: "Managed service & support",
    body: "Workflow setup, staff training, custom agents, model upgrades and local SLA.",
    scope: "Included in both",
  },
  {
    num: "03",
    Icon: Bot,
    title: "AI agents & workflows",
    body: "Cited document Q&A, WhatsApp receptionist, scheduled briefings and browser research.",
    scope: "Included in both",
  },
  {
    num: "02",
    Icon: Layers,
    title: "SphereX OS & agent harness",
    body: "Open models (Gemma, Llama, Qwen, Mistral), encrypted vault, per-user permissions and tool runtime.",
    scope: "Included in both",
  },
  {
    num: "01",
    Icon: Cpu,
    title: "Private on-premise hardware",
    body: "Dedicated AI compute and redundant storage installed inside your office — owned or leased.",
    scope: "Full stack only",
    fullOnly: true,
  },
];

const HOW_STEPS = [
  {
    num: "01",
    title: "Share your requirement",
    body: "Tell us what you want AI to handle, your team size, and whether you need software + harness or the full stack. We reply within one business day.",
  },
  {
    num: "02",
    title: "We design your stack",
    body: "On a 15–30 minute call, we map your workflows, check hardware sizing, and demo SphereX live with the internet cable unplugged.",
  },
  {
    num: "03",
    title: "30-day pilot in your office",
    body: "We deploy on your server or our demo unit, wire your first workflow, train staff, and agree 3 measurable pass/fail goals upfront.",
  },
  {
    num: "04",
    title: "Go live, on your terms",
    body: "Continue on Software + Harness, Lease-to-Own, or outright ownership — and add new AI agents as your business grows.",
  },
];

const FAQ: FaqItem[] = [
  {
    q: "What's the catch with the 30-day pilot?",
    a: "No catch. We charge from ₹50,000 (+ GST) because we dedicate engineering time — and hardware if needed — to wire a real workflow in your office. Before starting, we agree 3 measurable pass/fail goals in writing. If it hits them and you continue, 100% of the pilot fee is credited. If it misses, we remove the setup, give you a signed data-wipe certificate, and refund every rupee within 7 days.",
  },
  {
    q: "Can we buy just the software and agent harness for our own hardware?",
    a: (
      <>
        Yes. If you already have an RTX workstation, Mac Studio, or Linux server, we install SphereX OS, our agent
        harness and your workflows directly on your machine — no need to buy hardware from us.{" "}
        <Link href={`${GET_STARTED_HREF}?path=software`} className="mk-link">
          Request software + harness <ArrowRight size={14} />
        </Link>
      </>
    ),
  },
  {
    q: "Why not just use ChatGPT Team or cloud AI?",
    a: "Three practical differences: (1) Under India's DPDP Act (full enforcement 13 May 2027), your organisation stays accountable as a Data Fiduciary under Section 8(1) for how third-party vendors handle personal data; keeping AI in-house avoids sending sensitive client files to external cloud models. (2) Cloud chat tools don't continuously index tens of thousands of local office scans or run 24×7 WhatsApp reception and scheduled internal workflows. (3) SphereX has ₹0 per-token or per-seat AI usage bills.",
  },
  {
    q: "How does DysoSphere help with India's DPDP Act?",
    a: (
      <>
        Personal data and documents stay physically inside your office in India, even during AI inference — no external
        cloud AI transfer, full erasure on request, and per-user access control. Overall compliance also depends on your
        organisation&apos;s own notice, consent and retention policies, which we help configure SphereX to support.{" "}
        <Link href="/security" className="mk-link">
          Read security &amp; DPDP details <ArrowRight size={14} />
        </Link>
      </>
    ),
  },
  {
    q: "What if the hardware fails — or what if DysoSphere shuts down?",
    a: "Under our SLA and lease plans we cover hardware replacement, redundant storage and immutable snapshots. Just as importantly, SphereX runs on open standards — Linux, PostgreSQL, standard folders and open-weight models (Gemma, Llama, Qwen, Mistral) — with zero cloud tether. Your setup keeps working offline and you always own your files.",
  },
  {
    q: "Do we need an IT or AI team to set it up?",
    a: "No. We handle installation, workflow integration, staff onboarding and ongoing updates. Your team uses familiar web apps, shared folders and WhatsApp.",
  },
  {
    q: "Where does our data go?",
    a: "Nowhere. Files, prompts, conversations and indexes stay on your own network. SphereX sends zero telemetry to DysoSphere. Internet is only used for optional features you deliberately turn on — like WhatsApp messaging, web research or encrypted remote access.",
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
        "Full-stack private AI solutions for businesses — software, agent harness, custom AI workflows and optional on-premise hardware.",
    },
    {
      "@type": "SoftwareApplication",
      name: "SphereX by DysoSphere",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Linux",
      description:
        "Full-stack private AI platform and agent harness for cited document search, 24×7 WhatsApp automation and scheduled business agents — deployed on your hardware or turnkey on-premise infrastructure.",
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ── 1. Hero ─────────────────────────────────────────────────────── */}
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
              We build, install and run private AI agents for your business — on your existing hardware or ours.
              Your data never leaves your office. Zero token bills.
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
                <Check size={15} /> Works fully offline
              </span>
              <span>
                <Check size={15} /> 30-day refundable pilot
              </span>
            </div>
          </div>

          <HeroWorkspace />
        </div>
      </section>

      {/* ── 2. Proof strip ──────────────────────────────────────────────── */}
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
              <BadgeCheck size={15} /> DPDP Ready
            </span>
          </div>
        </div>
      </section>

      {/* ── 3. Four terse value cards (RouterPlus-style) ────────────────── */}
      <section className="mk-section" aria-labelledby="values-title">
        <div className="mk-container">
          <SectionHead
            eyebrow="Built for real work"
            title={<span id="values-title">Private AI, without the trade-offs.</span>}
            lead="Keep your files inside your office, stop paying compounding cloud AI bills, and skip hiring an AI team."
          />
          <div className="mk-grid-4">
            {CORE_VALUES.map(({ Icon, title, body }) => (
              <article key={title} className="mk-card mk-reveal">
                <span className="mk-icon">
                  <Icon size={20} />
                </span>
                <h3 className="mk-h3">{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Generic use cases + interactive preview ──────────────────── */}
      <section className="mk-section mk-section-alt" id="use-cases" aria-labelledby="use-cases-title" style={{ scrollMarginTop: 72 }}>
        <div className="mk-container">
          <SectionHead
            eyebrow="Use cases"
            title={<span id="use-cases-title">Practical AI agents across your daily work.</span>}
            lead="We tailor SphereX to your documents, messaging channels and routines — built for any business where privacy matters."
          />
          <div className="mk-grid-3">
            {USE_CASES.map(({ Icon, title, body, example }) => (
              <article key={title} className="mk-card mk-card-hover mk-usecase-card mk-reveal">
                <span className="mk-icon">
                  <Icon size={20} />
                </span>
                <h3 className="mk-h3">{title}</h3>
                <p>{body}</p>
                <p className="mk-usecase-ex">{example}</p>
              </article>
            ))}
          </div>

          <div className="mk-demo-block" id="demo" style={{ scrollMarginTop: 88 }}>
            <DemoShowcase />
          </div>

          <VideoSlot url={VIDEO_URLS.overview} title="DysoSphere offline AI demo" />
        </div>
      </section>

      {/* ── 5. Full stack vs Software + Harness ─────────────────────────── */}
      <section className="mk-section" id="platform" aria-labelledby="platform-title" style={{ scrollMarginTop: 72 }}>
        <div className="mk-container">
          <SectionHead
            eyebrow="Full-stack AI solution"
            title={<span id="platform-title">Full stack, or just the part you need.</span>}
            lead="DysoSphere owns every layer of the stack — from the agent harness and OS to optional private hardware and ongoing support. Start with software on your existing server, or let us deliver everything turnkey."
          />

          <div className="mk-stack-grid">
            <div className="mk-stack-layers mk-reveal" aria-label="The four layers of the DysoSphere AI stack">
              {STACK_LAYERS.map(({ num, Icon, title, body, scope, fullOnly }) => (
                <div key={num} className={`mk-stack-layer${fullOnly ? " mk-stack-layer-hw" : ""}`}>
                  <span className="mk-stack-num mk-mono">{num}</span>
                  <span className="mk-icon">
                    <Icon size={18} />
                  </span>
                  <div className="mk-stack-body">
                    <div className="mk-stack-head">
                      <h3 className="mk-h3">{title}</h3>
                      <span className={`mk-tag mk-mono${fullOnly ? " mk-tag-dim" : ""}`}>{scope}</span>
                    </div>
                    <p>{body}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mk-stack-paths">
              <article className="mk-card mk-path-card mk-reveal">
                <span className="mk-tag mk-mono">Layers 02 – 04</span>
                <h3 className="mk-h3">Software + Harness</h3>
                <p>
                  Already have a Mac Studio, RTX workstation or Linux server? We install SphereX OS, our agent harness
                  and your custom workflows directly on your hardware — with ongoing model updates and support.
                </p>
                <Link href={`${GET_STARTED_HREF}?path=software`} className="mk-link" id="platform-software">
                  Request software + harness <ArrowRight size={15} />
                </Link>
              </article>

              <article className="mk-card mk-path-card mk-path-card-accent mk-reveal">
                <span className="mk-tag mk-mono">Layers 01 – 04 · Turnkey</span>
                <h3 className="mk-h3">Full Stack</h3>
                <p>
                  Want zero hardware headaches? We supply dedicated private hardware, install it inside your office,
                  wire your AI agents, train your team and manage the whole stack end-to-end.
                </p>
                <Link href={`${GET_STARTED_HREF}?path=full-stack`} className="mk-link" id="platform-fullstack">
                  Request full stack <ArrowRight size={15} />
                </Link>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. How it works (01–04) ─────────────────────────────────────── */}
      <section className="mk-section mk-section-alt" id="how-it-works" aria-labelledby="how-title" style={{ scrollMarginTop: 72 }}>
        <div className="mk-container">
          <SectionHead
            eyebrow="How it works"
            title={<span id="how-title">Proven on your workflows before you commit.</span>}
            lead="No long sales cycles, no black-box promises. See it work offline on your own kind of files first."
          />
          <ol className="mk-steps-4">
            {HOW_STEPS.map((step) => (
              <li key={step.num} className="mk-step mk-reveal">
                <span className="mk-step-mono mk-mono">{step.num}</span>
                <h3 className="mk-h3">{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── 7. Pricing (Hybrid: transparent entry + monthly anchors) ────── */}
      <section className="mk-section" id="pricing" aria-labelledby="pricing-title" style={{ scrollMarginTop: 72 }}>
        <div className="mk-container">
          <SectionHead
            eyebrow="Pricing"
            title={<span id="pricing-title">Start with a 30-day pilot. Scale on your terms.</span>}
            lead="Transparent starting points with zero per-token AI bills. Custom sizing available for larger teams. All prices exclude GST."
          />

          {/* Featured Pilot Banner */}
          <div className="mk-pilot-banner mk-reveal">
            <div className="mk-pilot-copy">
              <span className="mk-pill">
                <span className="mk-pill-dot" aria-hidden="true" /> Start here · Zero risk
              </span>
              <h3 className="mk-h2" style={{ fontSize: "clamp(1.55rem, 2.8vw, 2.1rem)", marginTop: 14 }}>
                30-Day Office Pilot — <span className="mk-grad">from ₹50,000</span>
              </h3>
              <p className="mk-muted" style={{ marginTop: 10, maxWidth: 620 }}>
                We install a working setup inside your office (on our demo box or your hardware), wire one core
                workflow, train your staff, and sign 3 measurable pass/fail goals upfront.
              </p>
              <div className="mk-hero-micro" style={{ marginTop: 18 }}>
                <span>
                  <Check size={15} /> 100% credited if you continue
                </span>
                <span>
                  <Check size={15} /> 100% refunded in 7 days if goals miss
                </span>
                <span>
                  <Check size={15} /> Signed data-wipe certificate
                </span>
              </div>
            </div>
            <div className="mk-pilot-action">
              <GetStartedButton label="Start a pilot" href={`${GET_STARTED_HREF}?plan=pilot`} id="pricing-pilot" />
              <span className="mk-dim" style={{ fontSize: "0.82rem" }}>
                + GST · Bengaluru &amp; Mumbai on-site
              </span>
            </div>
          </div>

          {/* Three Deployment Tiers */}
          <div className="mk-pricing-grid">
            <article className="mk-card mk-price-card mk-reveal">
              <div className="mk-price-top">
                <span className="mk-icon">
                  <Layers size={20} />
                </span>
                <h3 className="mk-h3">Software + Harness</h3>
                <p className="mk-dim">Run on your existing server or workstation.</p>
              </div>
              <div className="mk-price-fig">
                <span className="mk-price-from">From</span>
                <strong>₹25,000</strong>
                <span className="mk-price-unit">/ month</span>
              </div>
              <p className="mk-price-sub">+ one-time setup &amp; GST</p>
              <ul className="mk-checks">
                <li>
                  <Check size={16} /> SphereX OS, agent harness &amp; encrypted vault
                </li>
                <li>
                  <Check size={16} /> Installed on your Mac Studio, RTX or Linux server
                </li>
                <li>
                  <Check size={16} /> Custom workflows &amp; model upgrades
                </li>
                <li>
                  <Check size={16} /> Ongoing local support &amp; SLA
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

            <article className="mk-card mk-price-card mk-price-card-featured mk-reveal">
              <div className="mk-price-top">
                <div className="mk-stack-head">
                  <span className="mk-icon">
                    <Server size={20} />
                  </span>
                  <span className="mk-tag mk-mono">Most popular</span>
                </div>
                <h3 className="mk-h3">Full Stack</h3>
                <p className="mk-dim">Turnkey hardware, OS, agents &amp; managed support.</p>
              </div>
              <div className="mk-price-fig">
                <span className="mk-price-from">From</span>
                <strong>₹45,000</strong>
                <span className="mk-price-unit">/ month</span>
              </div>
              <p className="mk-price-sub">Lease-to-own, or own outright · + GST</p>
              <ul className="mk-checks">
                <li>
                  <Check size={16} /> Dedicated private hardware in your office
                </li>
                <li>
                  <Check size={16} /> SphereX OS, vault &amp; 24×7 AI agents
                </li>
                <li>
                  <Check size={16} /> On-site install &amp; staff onboarding
                </li>
                <li>
                  <Check size={16} /> Managed SLA, updates &amp; hardware warranty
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

            <article className="mk-card mk-price-card mk-reveal">
              <div className="mk-price-top">
                <span className="mk-icon">
                  <ShieldCheck size={20} />
                </span>
                <h3 className="mk-h3">Custom &amp; Multi-Site</h3>
                <p className="mk-dim">Larger teams, multi-branch or air-gapped networks.</p>
              </div>
              <div className="mk-price-fig">
                <strong>Custom</strong>
              </div>
              <p className="mk-price-sub">Scoped to your team size &amp; workflows</p>
              <ul className="mk-checks">
                <li>
                  <Check size={16} /> Sized for 50–500+ users &amp; large file vaults
                </li>
                <li>
                  <Check size={16} /> Custom ERP, CRM &amp; internal tool integrations
                </li>
                <li>
                  <Check size={16} /> Dedicated security &amp; DPDP review
                </li>
                <li>
                  <Check size={16} /> Priority engineering support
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

          {/* Concise Cloud AI vs DysoSphere comparison in ₹ */}
          <div className="mk-compare mk-reveal" style={{ marginTop: 48 }}>
            <table>
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">Dimension</span>
                  </th>
                  <th scope="col">Cloud AI subscriptions</th>
                  <th scope="col" className="mk-us">
                    DysoSphere (SphereX)
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["AI usage & token costs", "₹15,000–₹45,000+/month per automated workflow, plus per-seat fees", "₹0 — unlimited local runs, no token fees"],
                  ["Where your data lives", "External third-party cloud servers", "Inside your office, on your own network"],
                  ["Works without internet", "No", "Yes — fully offline & air-gap capable"],
                  ["Setup & maintenance", "Hire engineers to stitch APIs & integrations", "Done for you — wired to your workflows"],
                  ["India DPDP Act (May 2027)", "External data processor oversight required", "Zero external cloud AI transfers; full local erasure"],
                ].map(([label, them, us]) => (
                  <tr key={label}>
                    <td>{label}</td>
                    <td className="mk-them">
                      <span className="mk-cell">
                        <X size={16} /> {them}
                      </span>
                    </td>
                    <td className="mk-us">
                      <span className="mk-cell">
                        <Check size={16} /> {us}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mk-footnote">
            Need help estimating what fits?{" "}
            <Link href="/security" className="mk-link" style={{ fontSize: "0.84rem" }}>
              See how we protect your data <ArrowRight size={13} />
            </Link>
          </p>
        </div>
      </section>

      {/* ── 8. FAQ ──────────────────────────────────────────────────────── */}
      <section className="mk-section mk-section-alt" id="faq" aria-label="Frequently asked questions">
        <div className="mk-container">
          <Faq items={FAQ} />
        </div>
      </section>

      {/* ── 9. Final CTA ────────────────────────────────────────────────── */}
      <CtaBand />
    </>
  );
}
