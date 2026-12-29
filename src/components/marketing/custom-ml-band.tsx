// ============================================================================
// Zero-Paragraph Infographic Band — Custom AI Models (ML) Plugged Into Agents.
// Plain layman-friendly visual contrast: Generic prompt-only AI vs Custom AI
// trained on a company's past data plugged straight into SphereX local agents.
// ============================================================================

import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpenCheck,
  Cpu,
  FileScan,
  Lock,
  Route,
  ShieldAlert,
} from "lucide-react";
import { GET_STARTED_HREF } from "./site";

const CAPABILITIES = [
  {
    Icon: Route,
    title: "Smart triage",
    from: "Incoming query",
    to: "Urgent / normal routed",
  },
  {
    Icon: FileScan,
    title: "Form & bill reader",
    from: "Messy scan / PDF",
    to: "Clean Tally & ERP fields",
  },
  {
    Icon: ShieldAlert,
    title: "Early risk alerts",
    from: "Daily records",
    to: "Flags mismatches & leaks",
  },
  {
    Icon: BookOpenCheck,
    title: "Your firm's style",
    from: "Past templates",
    to: "Drafts in your exact format",
  },
] as const;

export function CustomAiBand() {
  return (
    <div className="mk-cmai" id="custom-ai" style={{ scrollMarginTop: 88 }}>
      <div className="mk-cmai-head">
        <p className="mk-eyebrow" style={{ marginBottom: 8 }}>
          <Cpu size={13} aria-hidden="true" /> Custom AI models · ML
        </p>
        <h2 className="mk-h3" style={{ fontSize: "clamp(1.45rem, 2.7vw, 2rem)" }}>
          Generic AI guesses. <span className="mk-grad">Custom AI trained on your data gets it right.</span>
        </h2>
      </div>

      {/* 2-Row Visual Contrast Infographic */}
      <div className="mk-cmai-compare">
        <div className="mk-cmai-row mk-cmai-row-bad" aria-label="Prompt-only generic AI limitation">
          <span className="mk-cmai-label mk-mono">
            <AlertTriangle size={12} aria-hidden="true" /> Generic prompt-only AI
          </span>
          <div className="mk-cmai-flow mk-cmai-flow-3">
            <div className="mk-cmai-node">
              <span className="mk-ind-step mk-mono">IN</span>
              <strong>Your Office Files</strong>
            </div>
            <ArrowRight size={15} className="mk-ind-arrow" aria-hidden="true" />
            <div className="mk-cmai-node">
              <span className="mk-ind-step mk-mono">PROMPT</span>
              <strong>Generic AI</strong>
            </div>
            <ArrowRight size={15} className="mk-ind-arrow" aria-hidden="true" />
            <div className="mk-cmai-node mk-cmai-node-warn">
              <span className="mk-ind-step mk-mono">RESULT</span>
              <strong>Guesses formats · Misses edge cases</strong>
            </div>
          </div>
        </div>

        <div className="mk-cmai-row mk-cmai-row-good" aria-label="DysoSphere custom AI model plugged into local agent">
          <span className="mk-cmai-label mk-cmai-label-good mk-mono">
            <Cpu size={12} aria-hidden="true" /> DysoSphere · Custom AI (ML) + Local Agent
          </span>
          <div className="mk-cmai-flow mk-cmai-flow-4">
            <div className="mk-cmai-node">
              <span className="mk-ind-step mk-mono">DATA</span>
              <strong>Your Past Records</strong>
              <small className="mk-mono">Stays private</small>
            </div>
            <ArrowRight size={15} className="mk-ind-arrow" aria-hidden="true" />
            <div className="mk-cmai-node mk-cmai-node-ml">
              <span className="mk-ind-step mk-mono">CUSTOM AI · ML</span>
              <strong>Trained Specialist Model</strong>
              <small className="mk-mono">Runs locally in ms</small>
            </div>
            <ArrowRight size={15} className="mk-ind-arrow" aria-hidden="true" />
            <div className="mk-cmai-node mk-cmai-node-core">
              <span className="mk-ind-step mk-mono">AGENT</span>
              <strong>SphereX Local Agent</strong>
              <small className="mk-mono">Calls model + cites</small>
            </div>
            <ArrowRight size={15} className="mk-ind-arrow" aria-hidden="true" />
            <div className="mk-cmai-node mk-cmai-node-out">
              <span className="mk-ind-step mk-mono">RESULT</span>
              <strong>Accurate Action</strong>
              <small className="mk-mono">Zero cloud leaks</small>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Ultra-Compact IN -> OUT Visual Tiles */}
      <div className="mk-cmai-tiles">
        {CAPABILITIES.map(({ Icon, title, from, to }) => (
          <div key={title} className="mk-cmai-tile mk-spotlight">
            <div className="mk-cmai-tile-top">
              <span className="mk-icon">
                <Icon size={17} />
              </span>
              <strong>{title}</strong>
            </div>
            <div className="mk-cmai-io mk-mono">
              <span>{from}</span>
              <ArrowRight size={12} aria-hidden="true" />
              <em>{to}</em>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Trust Chips + Pre-filled CTA */}
      <div className="mk-cmai-foot">
        <div className="mk-ind-chips">
          <span className="mk-mono">
            <Lock size={11} style={{ display: "inline", verticalAlign: "-1px", marginRight: 5 }} aria-hidden="true" />
            Data stays private
          </span>
          <span className="mk-mono">You own the model weights</span>
          <span className="mk-mono">Optional add-on after pilot</span>
        </div>
        <Link href={`${GET_STARTED_HREF}?usecase=custom-ml`} className="mk-link" id="custom-ai-cta">
          Scope custom AI <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}

