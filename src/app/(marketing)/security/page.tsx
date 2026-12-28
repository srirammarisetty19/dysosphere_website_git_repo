// ============================================================================
// /security — trust & privacy page: on-premise boundary, 6 layers of
// protection, India DPDP Act (Sec. 8(1)) + data residency + HIPAA, security FAQ.
// ============================================================================

import type { Metadata } from "next";
import {
  Archive,
  BadgeCheck,
  Bot,
  CloudOff,
  EyeOff,
  HardDrive,
  KeyRound,
  Laptop,
  Lock,
  ShieldCheck,
  Smartphone,
  Users,
  WifiOff,
} from "lucide-react";
import { CtaBand, Faq, SectionHead, type FaqItem } from "@/components/marketing/blocks";

export const metadata: Metadata = {
  title: "Security & privacy — your data never leaves your office",
  description:
    "How DysoSphere protects your data: on-premise AI inference (on your hardware or ours), India DPDP Act readiness, AES-256 encryption, zero telemetry, per-user access control and air-gap support.",
  alternates: { canonical: "/security" },
};

const PILLARS = [
  {
    Icon: CloudOff,
    title: "On-premise by design",
    body: "Your files, open models and AI processing run inside your own office network — on your existing hardware or turnkey SphereX hardware. No external cloud AI provider sees your data.",
  },
  {
    Icon: Lock,
    title: "AES-256 encryption",
    body: "Hardware-accelerated encryption at rest and encrypted connections in transit, including optional remote access.",
  },
  {
    Icon: EyeOff,
    title: "Zero telemetry",
    body: "SphereX never phones home. No analytics, no usage logs sent to us, no content scanning. We can't see your data — by design.",
  },
  {
    Icon: Users,
    title: "Per-user access control",
    body: "Every person and department gets their own account and data scope. AI answers respect the exact same permissions.",
  },
  {
    Icon: Archive,
    title: "Ransomware protection",
    body: "Immutable snapshots and version history let you roll files back to a clean point in time.",
  },
  {
    Icon: WifiOff,
    title: "Air-gap capable",
    body: "AI inference, document search and file storage keep working with zero internet access for high-security offices.",
  },
];

const FAQ: FaqItem[] = [
  {
    q: "How does DysoSphere help with India's DPDP Act (May 2027)?",
    a: "Under India's Digital Personal Data Protection (DPDP) Act (full enforcement 13 May 2027), your organisation stays accountable as a Data Fiduciary under Section 8(1) for how third-party vendors handle personal data. Because SphereX processes documents and AI queries inside your own office in India — with zero data sent to external cloud AI models — there is no external AI data transfer, data can be fully erased on request, and access is scoped per user. Compliance also depends on your organisation's own notice, consent and retention policies, and we help configure SphereX to support them.",
  },
  {
    q: "Does any of our data go to DysoSphere?",
    a: "No. SphereX doesn't send files, prompts, AI conversations or usage analytics to us or anyone else. Data only leaves your network when you deliberately enable an internet feature such as WhatsApp messaging, web research or encrypted remote access.",
  },
  {
    q: "Are our files ever used to train AI models?",
    a: "Never. Open-weight models (Gemma, Llama, Qwen, Mistral) run locally inside your network. Nothing is uploaded, so nothing can ever be used to train a third-party model.",
  },
  {
    q: "What happens to our data at the end of a 30-day pilot if we don't continue?",
    a: "If you choose not to continue after a pilot, we securely wipe all customer data from the demo hardware and hand you a signed Data-Wipe Certificate before removing the unit — or uninstall cleanly if running on your own server.",
  },
  {
    q: "What does “HIPAA-ready” mean?",
    a: "SphereX provides the technical safeguards HIPAA expects — on-premise data storage and AI processing, encryption at rest and in transit, per-user access control and backups. Full compliance also depends on your organisation's own policies and procedures, and we help configure SphereX to support them.",
  },
  {
    q: "How does remote access stay secure?",
    a: "Remote access uses an end-to-end encrypted tunnel directly to your SphereX deployment, with no port forwarding required. You can switch it off entirely if you want a strictly offline setup.",
  },
];

export default function SecurityPage() {
  return (
    <>
      <section className="mk-page-hero" aria-labelledby="security-title">
        <div className="mk-container mk-split">
          <div>
            <p className="mk-eyebrow">Security &amp; privacy</p>
            <h1 className="mk-h1" id="security-title">
              Your data never leaves your office.
            </h1>
            <p className="mk-lead">
              Cloud AI asks you to send sensitive client files to someone else&apos;s servers. DysoSphere brings the AI
              to your data — inside your own network, whether on your existing hardware or ours.
            </p>
            <div className="mk-hero-micro" style={{ marginTop: 28 }}>
              <span>
                <BadgeCheck size={15} /> India DPDP Act ready
              </span>
              <span>
                <BadgeCheck size={15} /> AES-256 encryption
              </span>
              <span>
                <BadgeCheck size={15} /> Zero telemetry
              </span>
            </div>
          </div>

          {/* Network boundary diagram */}
          <div
            className="mk-diagram mk-reveal"
            role="img"
            aria-label="Diagram: your team connects to SphereX inside your own network; zero data goes to external cloud AI"
          >
            <div className="mk-diagram-zone">
              <span className="mk-diagram-label">Your office network</span>
              <div className="mk-diagram-row">
                <div className="mk-node">
                  <span>
                    <Laptop size={16} /> Laptops
                  </span>
                  <span>
                    <Smartphone size={16} /> Phones
                  </span>
                  <span>
                    <Users size={16} /> Your team
                  </span>
                </div>
                <div className="mk-wire" />
                <div className="mk-node mk-node-main">
                  <strong>SphereX Stack</strong>
                  <span>
                    <Bot size={16} /> Local AI agents
                  </span>
                  <span>
                    <HardDrive size={16} /> Encrypted vault
                  </span>
                  <span>
                    <KeyRound size={16} /> Role permissions
                  </span>
                </div>
              </div>
            </div>
            <div className="mk-diagram-cloud">
              <CloudOff size={18} /> No external cloud AI · 0 bytes sent to third parties
            </div>
          </div>
        </div>
      </section>

      <section className="mk-section mk-section-alt" aria-labelledby="pillars-title">
        <div className="mk-container">
          <SectionHead
            eyebrow="How we protect you"
            title={<span id="pillars-title">Six layers of protection, built in.</span>}
          />
          <div className="mk-grid-3">
            {PILLARS.map(({ Icon, title, body }) => (
              <article key={title} className="mk-card mk-reveal">
                <span className="mk-icon">
                  <Icon size={20} />
                </span>
                <h2 className="mk-h3">{title}</h2>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mk-section" aria-labelledby="compliance-title">
        <div className="mk-container">
          <SectionHead
            eyebrow="Compliance"
            title={<span id="compliance-title">Built for regulated teams.</span>}
            lead="When files and AI processing never leave your premises, meeting data-protection and confidentiality obligations becomes far simpler."
          />
          <div className="mk-grid-3">
            <article className="mk-card mk-reveal">
              <span className="mk-icon">
                <ShieldCheck size={20} />
              </span>
              <h3 className="mk-h3">India DPDP Act ready</h3>
              <p>
                Ahead of 13 May 2027 enforcement, keep personal data in India on your own servers — simplifying Section
                8(1) fiduciary accountability, access control and full erasure on request.
              </p>
            </article>
            <article className="mk-card mk-reveal">
              <span className="mk-icon">
                <Lock size={20} />
              </span>
              <h3 className="mk-h3">Privilege &amp; data residency</h3>
              <p>
                Client contracts, financial records and internal IP physically stay in your building and jurisdiction,
                never processed by an external AI vendor.
              </p>
            </article>
            <article className="mk-card mk-reveal">
              <span className="mk-icon">
                <BadgeCheck size={20} />
              </span>
              <h3 className="mk-h3">HIPAA-ready</h3>
              <p>
                Patient records are stored and processed on-site — including AI inference — with AES-256 encryption,
                per-user access controls and local backups.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="mk-section mk-section-alt" aria-label="Security questions">
        <div className="mk-container">
          <Faq items={FAQ} title="Security questions." />
        </div>
      </section>

      <CtaBand
        title="Have a security review to pass?"
        lead="We're happy to walk your IT, legal or compliance team through how SphereX handles data — and run a live demo with the internet unplugged."
      />
    </>
  );
}
