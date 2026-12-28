// ============================================================================
// /about — mission, why cloud AI falls short, values, founders (names & emails
// only, no photos or LinkedIn links per founder preference).
// ============================================================================

import type { Metadata } from "next";
import { Ban, Boxes, EyeOff, Globe, HandCoins, Lock, Mail, MapPin, ShieldCheck, Sparkles, Users } from "lucide-react";
import { CtaBand, SectionHead } from "@/components/marketing/blocks";
import { CITIES_LABEL, CONTACT_EMAIL, EVENT_PROOF_LABEL, FOUNDERS } from "@/components/marketing/site";

export const metadata: Metadata = {
  title: "About DysoSphere — full-stack private AI for businesses",
  description:
    "DysoSphere builds full-stack private AI — software, agent harness, workflows and optional on-premise hardware — so businesses can run AI without sending their data to the cloud.",
  alternates: { canonical: "/about" },
};

const PROBLEMS = [
  {
    Icon: EyeOff,
    title: "Privacy erosion",
    body: "Sensitive client files pasted into external tools create confidentiality and compliance exposure you can't easily undo.",
  },
  {
    Icon: HandCoins,
    title: "Compounding bills",
    body: "Per-seat subscriptions, cloud storage and per-token API charges grow every month as your team adopts more workflows.",
  },
  {
    Icon: Lock,
    title: "Vendor lock-in",
    body: "Documents in one cloud, chat history in another, automations in a third — switching becomes painful by design.",
  },
  {
    Icon: Globe,
    title: "Engineering gap",
    body: "Raw LLM APIs aren't a product. Turning models into reliable daily workflows takes infrastructure and harness engineering.",
  },
];

const VALUES = [
  {
    Icon: ShieldCheck,
    title: "Privacy first",
    body: "Zero telemetry, zero cloud AI relay. Your files and prompts stay inside your office network.",
  },
  {
    Icon: Boxes,
    title: "Open architecture",
    body: "Open models (Gemma, Llama, Qwen, Mistral) and open standards — deploy on your own hardware or ours.",
  },
  {
    Icon: Ban,
    title: "No token rent",
    body: "Unlimited local inference with ₹0 per-token fees, backed by clear, risk-reversed 30-day pilots.",
  },
  {
    Icon: Users,
    title: "Built with customers",
    body: "We work directly with every team — wiring workflows, training staff and supporting you locally.",
  },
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
            AI shouldn&apos;t force businesses to hand over their most sensitive documents or pay per-token rent forever.
            DysoSphere is a full-stack private AI company built on a simple principle: your AI should run inside your
            office, work on your real workflows, and answer only to you.
          </p>
          <p className="mk-lead">
            Through our SphereX platform — spanning the OS, agent harness, custom workflows and optional on-premise
            hardware — you can take just the software on servers you already own, or let us deliver and run the entire
            stack end-to-end.
          </p>
          <div className="mk-hero-micro" style={{ marginTop: 28 }}>
            <span>
              <MapPin size={15} /> {CITIES_LABEL}
            </span>
            <span>
              <Sparkles size={15} /> {EVENT_PROOF_LABEL}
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
        lead="Whether you need software + harness on your own server or a turnkey full-stack deployment, we reply within one business day."
      />
    </>
  );
}
