// ============================================================================
// Marketing footer — clean, concise, RouterPlus-inspired link layout
// ============================================================================

import Link from "next/link";
import { Award, Mail, MapPin } from "lucide-react";
import { DSLogo } from "@/components/ui/ds-logo";
import { BOOK_DEMO_URL, CITIES_LABEL, CONTACT_EMAIL, EVENT_PROOF_LABEL, GET_STARTED_HREF, SOCIAL_LINKS } from "./site";

const COLUMNS: { title: string; links: { href: string; label: string; external?: boolean }[] }[] = [
  {
    title: "Platform",
    links: [
      { href: "/#use-cases", label: "Use cases" },
      { href: "/#custom-ai", label: "Custom AI models" },
      { href: "/#platform", label: "Full stack & software" },
      { href: "/#pricing", label: "Pricing" },
      { href: "/security", label: "Security" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: GET_STARTED_HREF, label: "Get started" },
      { href: BOOK_DEMO_URL, label: "Book a demo", external: true },
      { href: "/login?service=ai", label: "Login" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of use" },
    ],
  },
];

const ACTIVE_SOCIALS = [
  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin },
  { label: "YouTube", href: SOCIAL_LINKS.youtube },
  { label: "Instagram", href: SOCIAL_LINKS.instagram },
].filter((s) => Boolean(s.href));

export function SiteFooter() {
  return (
    <footer className="mk-footer">
      <div className="mk-container">
        <div className="mk-footer-grid">
          <div className="mk-footer-brand">
            <Link href="/" className="mk-logo" aria-label="DysoSphere home">
              <DSLogo size={20} className="mk-logo-mark" />
              <span>DysoSphere</span>
            </Link>
            <p>
              Full-stack private AI: software, agent harness, workflows and optional on-premise hardware for businesses
              that keep their data in-house.
            </p>
            <div className="mk-footer-meta">
              <span>
                <MapPin size={14} aria-hidden="true" /> {CITIES_LABEL}
              </span>
              <span>
                <Award size={14} aria-hidden="true" /> {EVENT_PROOF_LABEL}
              </span>
            </div>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mk-team-email" id="footer-email">
              <Mail size={15} /> {CONTACT_EMAIL}
            </a>
            {ACTIVE_SOCIALS.length > 0 && (
              <div className="mk-footer-socials">
                {ACTIVE_SOCIALS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.external ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer">
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href}>{l.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mk-footer-bottom">
          <span>© {new Date().getFullYear()} DysoSphere. All rights reserved.</span>
          <span>Full-stack private AI · On-premise AI agents · India DPDP Act ready</span>
        </div>
      </div>
    </footer>
  );
}
