// ============================================================================
// Visible 2×2 Industry Infographic Bento Grid:
// Clinics · Law & CA Firms · Hospitals · Your Industry
// Zero paragraphs — each card shows a 3-node visual flow (Input → SphereX →
// Outcome), 2 proof badges, and a pre-tagged CTA into /get-started.
// ============================================================================

import Link from "next/link";
import { ArrowRight, Briefcase, Building2, Scale, Stethoscope } from "lucide-react";
import { GET_STARTED_HREF } from "./site";

type IndustryCard = {
  id: string;
  Icon: typeof Stethoscope;
  title: string;
  metric: string;
  input: string;
  engine: string;
  output: string;
  chips: [string, string];
  cta: string;
  href: string;
};

const CARDS: IndustryCard[] = [
  {
    id: "clinic",
    Icon: Stethoscope,
    title: "Clinics",
    metric: "11s reply",
    input: "9 PM Patient WA",
    engine: "Triage AI (ML) + WA",
    output: "Slot Booked + 9 AM Brief",
    chips: ["English & Hinglish", "0 bytes to cloud"],
    cta: "Clinic pilot (from ₹25K)",
    href: `${GET_STARTED_HREF}?plan=pilot&industry=clinic`,
  },
  {
    id: "law-firm",
    Icon: Scale,
    title: "Law & CA Firms",
    metric: "<15s cited",
    input: "50K Scanned PDFs",
    engine: "Clause AI (ML) + RAG",
    output: "Page & Clause Cited",
    chips: ["Works internet OFF", "DPDP Sec. 8(1) ready"],
    cta: "Legal / CA pilot",
    href: `${GET_STARTED_HREF}?plan=pilot&industry=law-firm`,
  },
  {
    id: "hospital",
    Icon: Building2,
    title: "Hospitals",
    metric: "Dept RBAC",
    input: "EMR & Lab Files",
    engine: "Lab AI (ML) + Vault",
    output: "Summaries + Follow-ups",
    chips: ["HIPAA & DPDP ready", "Stays on-site"],
    cta: "Scope hospital setup",
    href: `${GET_STARTED_HREF}?path=full-stack&industry=hospital`,
  },
  {
    id: "custom",
    Icon: Briefcase,
    title: "Your Industry",
    metric: "Any stack",
    input: "Your Docs & Tools",
    engine: "Custom AI + Agents",
    output: "24×7 Custom Agents",
    chips: ["Software-only or Full Stack", "Open models"],
    cta: "Scope your workflow",
    href: GET_STARTED_HREF,
  },
];

export function IndustryGrid() {
  return (
    <div className="mk-ind-grid">
      {CARDS.map((card) => (
        <article key={card.id} className="mk-card mk-ind-card mk-spotlight" id={`usecase-${card.id}`}>
          <div className="mk-ind-head">
            <div className="mk-ind-title">
              <span className="mk-icon">
                <card.Icon size={18} />
              </span>
              <h3 className="mk-h3">{card.title}</h3>
            </div>
            <span className="mk-tag mk-mono">{card.metric}</span>
          </div>

          {/* 3-node visual workflow infographic */}
          <div className="mk-ind-flow" aria-label={`${card.input} to ${card.engine} to ${card.output}`}>
            <div className="mk-ind-node">
              <span className="mk-ind-step mk-mono">IN</span>
              <strong>{card.input}</strong>
            </div>
            <ArrowRight size={15} className="mk-ind-arrow" aria-hidden="true" />
            <div className="mk-ind-node mk-ind-node-core">
              <span className="mk-ind-step mk-mono">AI</span>
              <strong>{card.engine}</strong>
            </div>
            <ArrowRight size={15} className="mk-ind-arrow" aria-hidden="true" />
            <div className="mk-ind-node mk-ind-node-out">
              <span className="mk-ind-step mk-mono">OUT</span>
              <strong>{card.output}</strong>
            </div>
          </div>

          <div className="mk-ind-foot">
            <div className="mk-ind-chips">
              {card.chips.map((c) => (
                <span key={c} className="mk-mono">
                  {c}
                </span>
              ))}
            </div>
            <Link href={card.href} className="mk-link" id={`ind-cta-${card.id}`}>
              {card.cta} <ArrowRight size={14} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

