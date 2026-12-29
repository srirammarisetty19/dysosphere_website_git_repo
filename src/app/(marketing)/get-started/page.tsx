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
  title: "Get started | Share your private AI requirement",
  description:
    "Tell us what you want AI to do for your team: software + harness on your server, or a full-stack setup installed in your office. We reply within one business day.",
  alternates: { canonical: "/get-started" },
};

const HOW_IT_WORKS = [
  { num: "01", title: "Send requirement", body: "Name, work email, core workflow & software vs full stack." },
  { num: "02", title: "Stack sizing (1 day)", body: "A founder replies within one business day with recommended setup & offline demo." },
  { num: "03", title: "30-day office pilot", body: "₹25K on your server or ₹50K with our hardware (+ GST), 3 written KPIs. 100% credited or refunded with data wipe." },
  { num: "04", title: "Go live", body: "Software + harness, lease-to-own, or outright ownership with local SLA." },
];

const REQUEST_GUIDE = [
  { label: "Use cases", body: "Cited doc search, 24×7 WhatsApp replies, daily briefings, private team chat or custom agents." },
  { label: "Software or full stack", body: "Existing Mac Studio / RTX / Linux server, or hardware installed inside your office." },
  { label: "Team & data", body: "Rough user count and data volume so we size compute accurately." },
  { label: "Pilot & compliance", body: "Target go-live timeline plus India DPDP, HIPAA or air-gap needs." },
];

function parsePath(raw?: string): PathChoice | undefined {
  if (raw === "full-stack" || raw === "software" || raw === "unsure") return raw;
  return undefined;
}

export default async function GetStartedPage({
  searchParams,
}: {
  searchParams: Promise<{ path?: string; plan?: string; industry?: string; usecase?: string }>;
}) {
  const sp = await searchParams;
  const initialPath = parsePath(sp.path);
  const initialPlan = typeof sp.plan === "string" ? sp.plan : undefined;
  const initialIndustry = typeof sp.industry === "string" ? sp.industry : undefined;
  const initialUseCase = typeof sp.usecase === "string" ? sp.usecase : undefined;

  return (
    <>
      <section className="mk-page-hero mk-cap-hero" aria-labelledby="gs-title">
        <div className="mk-container mk-cap-narrow">
          <p className="mk-eyebrow">Get started</p>
          <h1 className="mk-h1" id="gs-title">
            Your private AI stack, <span className="mk-grad">sized to your team.</span>
          </h1>
          <p className="mk-lead">
            Software + harness on your hardware, or hardware installed in your office. {REPLY_PROMISE} Or,{" "}
            <a href={BOOK_DEMO_URL} target="_blank" rel="noopener noreferrer" className="mk-inline-link">
              book a demo directly
            </a>
            .
          </p>

          <div style={{ marginTop: 36 }}>
            <RequirementForm
              initialPath={initialPath}
              initialPlan={initialPlan}
              initialIndustry={initialIndustry}
              initialUseCase={initialUseCase}
            />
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
                To scope your setup or size a pilot, we only need file types, approximate volumes and workflow goals. We
                never ask for your actual documents, contracts or customer records. Estimates are non-binding until a
                written agreement is signed.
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

