// ============================================================================
// /get-started — RouterPlus /capacity-inspired requirement intake page.
// Clean intent selection → 3-field requirement form → RECEIVED + optional
// sizing details → 4-step How it works → What to include → Privacy guarantee.
// ============================================================================

import type { Metadata } from "next";
import { Mail, ShieldCheck } from "lucide-react";
import { RequirementForm, type PathChoice } from "@/components/marketing/requirement-form";
import { BOOK_DEMO_URL, CITIES_LABEL, CONTACT_EMAIL, FOUNDERS, REPLY_PROMISE } from "@/components/marketing/site";

export const metadata: Metadata = {
  title: "Get started — share your private AI requirement",
  description:
    "Tell us what you want AI to do for your team — software + harness on your existing hardware, or a turnkey full-stack setup inside your office. We reply within one business day.",
  alternates: { canonical: "/get-started" },
};

const HOW_IT_WORKS = [
  {
    num: "01",
    title: "Send your requirement",
    body: "Share your name, work email and the workflows you want AI to handle. Tell us whether you want software + harness on your own server or a full-stack setup.",
  },
  {
    num: "02",
    title: "We scope your stack",
    body: "A founder reviews your requirement and replies within one business day with recommended models, workflow design and hardware sizing (or compatibility on your existing server).",
  },
  {
    num: "03",
    title: "30-day pilot in your office",
    body: "Start with a 30-day office pilot (from ₹50,000 + GST) backed by 3 written pass/fail goals — 100% credited if you continue, 100% refunded + data-wipe certificate if we miss.",
  },
  {
    num: "04",
    title: "Go live, on your terms",
    body: "Run software + harness on your own server, lease-to-own, or own the hardware outright — with ongoing model updates, new agents and local support.",
  },
];

const REQUEST_GUIDE = [
  {
    label: "Use cases",
    body: "Document search with citations, 24×7 WhatsApp customer replies, scheduled daily briefings, private team chat, web research or custom workflows.",
  },
  {
    label: "Software or full stack",
    body: "Already have a Mac Studio, RTX workstation or Linux server? Pick Software + Harness. Want turnkey hardware installed in your office? Pick Full Stack.",
  },
  {
    label: "Team size & data",
    body: "Roughly how many people will use it and how many files or terabytes you have — enough for us to size local compute and storage accurately.",
  },
  {
    label: "Pilot & timeline",
    body: "Let us know if you'd like to start with a 30-day office pilot and when you're aiming to go live.",
  },
  {
    label: "Privacy & compliance",
    body: "India DPDP Act requirements, fully air-gapped operation, department-level permissions or HIPAA safeguards.",
  },
];

function parsePath(raw?: string): PathChoice | undefined {
  if (raw === "full-stack" || raw === "software" || raw === "unsure") return raw;
  return undefined;
}

export default async function GetStartedPage({
  searchParams,
}: {
  searchParams: Promise<{ path?: string; plan?: string }>;
}) {
  const sp = await searchParams;
  const initialPath = parsePath(sp.path);
  const initialPlan = typeof sp.plan === "string" ? sp.plan : undefined;

  return (
    <>
      <section className="mk-page-hero mk-cap-hero" aria-labelledby="gs-title">
        <div className="mk-container mk-cap-narrow">
          <p className="mk-eyebrow">Get started</p>
          <h1 className="mk-h1" id="gs-title">
            Your private AI stack, <span className="mk-grad">built for your team.</span>
          </h1>
          <p className="mk-lead">
            Software + agent harness on your own hardware, or a turnkey full-stack deployment inside your office.{" "}
            {REPLY_PROMISE} Or,{" "}
            <a href={BOOK_DEMO_URL} target="_blank" rel="noopener noreferrer" className="mk-inline-link">
              book a demo directly
            </a>
            .
          </p>

          <div style={{ marginTop: 36 }}>
            <RequirementForm initialPath={initialPath} initialPlan={initialPlan} />
          </div>
        </div>
      </section>

      {/* ── How it works (01–04) ────────────────────────────────────────── */}
      <section className="mk-section mk-section-alt" aria-labelledby="gs-how-title">
        <div className="mk-container mk-cap-narrow">
          <p className="mk-eyebrow">How it works</p>
          <h2 className="mk-h2" id="gs-how-title">
            Private AI sized to your work, proven before you commit.
          </h2>
          <p className="mk-lead">
            You share your requirements once. We design the right combination of open models, agents and infrastructure,
            prove it on your workflows during a 30-day pilot, and support it ongoing.
          </p>

          <ol className="mk-cap-steps">
            {HOW_IT_WORKS.map((step) => (
              <li key={step.num} className="mk-cap-step mk-reveal">
                <span className="mk-step-mono mk-mono">{step.num}</span>
                <div>
                  <h3 className="mk-h3">{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── What to put in your request + We don't need your data ───────── */}
      <section className="mk-section" aria-labelledby="gs-guide-title">
        <div className="mk-container mk-cap-narrow">
          <h2 className="mk-h2" id="gs-guide-title" style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}>
            What to put in your request
          </h2>
          <p className="mk-muted" style={{ marginTop: 10 }}>
            Your name, work email and main use case are enough to start. Anything else helps us give you a closer first
            estimate.
          </p>

          <dl className="mk-cap-dl">
            {REQUEST_GUIDE.map((row) => (
              <div key={row.label} className="mk-cap-dl-row">
                <dt>{row.label}</dt>
                <dd>{row.body}</dd>
              </div>
            ))}
          </dl>

          <div className="mk-cap-privacy mk-reveal">
            <span className="mk-icon">
              <ShieldCheck size={20} />
            </span>
            <div>
              <h3 className="mk-h3">We don&apos;t need your data</h3>
              <p>
                To scope your setup or size a pilot, we only need file types, approximate volumes and workflow goals —
                never your actual documents, contracts or customer records. Estimates are non-binding until a written
                agreement is signed.
              </p>
            </div>
          </div>

          <div className="mk-card mk-cap-direct" style={{ marginTop: 32 }}>
            <div>
              <h3 className="mk-h3">Prefer email?</h3>
              <p className="mk-dim" style={{ fontSize: "0.9rem", marginTop: 4 }}>
                {CITIES_LABEL} · A founder reads every message personally.
              </p>
            </div>
            <div className="mk-cap-emails">
              <a href={`mailto:${CONTACT_EMAIL}`} className="mk-team-email">
                <Mail size={14} /> {CONTACT_EMAIL}
              </a>
              {FOUNDERS.map((f) => (
                <a key={f.email} href={`mailto:${f.email}`} className="mk-team-email" aria-label={`Email ${f.name}`}>
                  <Mail size={14} /> {f.name} · {f.email}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

