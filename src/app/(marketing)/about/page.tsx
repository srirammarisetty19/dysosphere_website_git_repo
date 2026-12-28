// ============================================================================
// /about — mission, why cloud AI falls short, values, founders (names & emails
// only, no photos or LinkedIn links per founder preference).
// ============================================================================

import type { Metadata } from "next";
import { Award, Ban, Boxes, EyeOff, Globe, HandCoins, Lock, Mail, MapPin, ShieldCheck, Users } from "lucide-react";
import { CtaBand, SectionHead } from "@/components/marketing/blocks";
import { CITIES_LABEL, CONTACT_EMAIL, EVENT_PROOF_LABEL, FOUNDERS } from "@/components/marketing/site";

export const metadata: Metadata = {
  title: "About DysoSphere | Full-stack private AI for businesses",
  description:
    "DysoSphere builds full-stack private AI: software, agent harness, workflows and optional on-premise hardware so businesses can run AI without sending data to the cloud.",
  alternates: { canonical: "/about" },
};

const PROBLEMS = [
  { Icon: EyeOff, title: "Privacy exposure", body: "Confidential files pasted into cloud AI leave firm control." },
  { Icon: HandCoins, title: "Rising monthly bills", body: "Per-seat subscriptions and token fees climb every month." },
  { Icon: Lock, title: "Vendor lock-in", body: "Files, chat history and tools trapped in separate clouds." },
  { Icon: Globe, title: "Engineering gap", body: "Raw APIs don't turn into reliable workflows on their own." },
];

const VALUES = [
  { Icon: ShieldCheck, title: "Privacy first", body: "No telemetry. Your files and prompts stay in your office." },
  { Icon: Boxes, title: "Open stack", body: "Gemma, Llama, Qwen and Mistral on your hardware or ours." },
  { Icon: Ban, title: "No token rent", body: "Unlimited local inference with refundable 30-day pilots." },
  { Icon: Users, title: "Direct support", body: "Local workflow setup, staff training and direct founder support." },
];

export default function AboutPage() {
  return (
    <>
      <section className="mk-page-hero" aria-labelledby="about-title">
        <div className="mk-container" style={{ maxWidth: 960 }}>
          <p className="mk-eyebrow">About DysoSphere</p>
          <h1 className="mk-h1" id="about-title">
            We believe your intelligence should belong to you.
          </h1>
          <p className="mk-lead">
            DysoSphere is a full-stack private AI company. Take our SphereX software + agent harness on hardware you
            already own, or let us deliver and manage the complete stack inside your office.
          </p>
          <div className="mk-hero-micro" style={{ marginTop: 28 }}>
            <span>
              <MapPin size={15} /> {CITIES_LABEL}
            </span>
            <span>
              <Award size={15} /> {EVENT_PROOF_LABEL}
            </span>
          </div>
        </div>
      </section>

      <section className="mk-section mk-section-alt" aria-labelledby="why-title">
        <div className="mk-container">
          <SectionHead eyebrow="Why we exist" title={<span id="why-title">Cloud AI doesn&apos;t fit every business.</span>} />
          <div className="mk-grid-4">
            {PROBLEMS.map(({ Icon, title, body }) => (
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

      <section className="mk-section" aria-labelledby="values-title">
        <div className="mk-container">
          <SectionHead eyebrow="Our values" title={<span id="values-title">What we stand for.</span>} />
          <div className="mk-grid-4">
            {VALUES.map(({ Icon, title, body }) => (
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

      <section className="mk-section mk-section-alt" aria-labelledby="team-title">
        <div className="mk-container">
          <SectionHead
            eyebrow="Founding team"
            title={<span id="team-title">The people behind DysoSphere.</span>}
            lead="A focused engineering team building private AI for businesses across India. Reach any of us directly."
          />
          <div className="mk-grid-3">
            {FOUNDERS.map((f) => (
              <article key={f.email} className="mk-card mk-team-card mk-reveal">
                <span className="mk-avatar" aria-hidden="true">
                  {f.initials}
                </span>
                <h3 className="mk-h3">{f.name}</h3>
                <p style={{ marginTop: 0 }}>{f.role}</p>
                <a href={`mailto:${f.email}`} className="mk-team-email" aria-label={`Email ${f.name}`}>
                  <Mail size={15} /> {f.email}
                </a>
              </article>
            ))}
          </div>
          <p className="mk-footnote" style={{ marginTop: 24 }}>
            General enquiries:{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="mk-link" style={{ fontSize: "0.86rem" }}>
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </section>

      <CtaBand
        title="Let's build your private AI team."
        lead="Whether you need software + harness on your own server or hardware installed in your office, we reply within one business day."
      />
    </>
  );
}
