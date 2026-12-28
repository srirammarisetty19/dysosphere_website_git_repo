// ============================================================================
// Reusable marketing building blocks (server components)
// ============================================================================

import Link from "next/link";
import { ArrowRight, Calendar, ChevronDown } from "lucide-react";
import { AsciiCtaCanvas } from "./ascii-cta-canvas";
import { BOOK_DEMO_URL, CITIES_LABEL, CONTACT_EMAIL, GET_STARTED_HREF } from "./site";

export function SectionHead({
  eyebrow,
  title,
  lead,
  center = false,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  center?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className={`mk-section-head mk-reveal${center ? " mk-center" : ""}`}>
      {eyebrow && <p className="mk-eyebrow">{eyebrow}</p>}
      <Tag className={Tag === "h1" ? "mk-h1" : "mk-h2"}>{title}</Tag>
      {lead && <p className="mk-lead">{lead}</p>}
    </div>
  );
}

export function GetStartedButton({
  label = "Get started",
  size = "lg",
  href = GET_STARTED_HREF,
  variant = "primary",
  id,
}: {
  label?: string;
  size?: "lg" | "md" | "sm";
  href?: string;
  variant?: "primary" | "secondary";
  id?: string;
}) {
  const sizeClass = size === "lg" ? " mk-btn-lg" : size === "sm" ? " mk-btn-sm" : "";
  return (
    <Link href={href} className={`mk-btn mk-btn-${variant}${sizeClass}`} id={id}>
      {label} <ArrowRight size={size === "sm" ? 15 : 17} className="mk-arrow" />
    </Link>
  );
}

export function BookDemoButton({
  label = "Book a demo",
  size = "lg",
  variant = "secondary",
  showIcon = false,
  id,
}: {
  label?: string;
  size?: "lg" | "md" | "sm";
  variant?: "primary" | "secondary";
  showIcon?: boolean;
  id?: string;
}) {
  const sizeClass = size === "lg" ? " mk-btn-lg" : size === "sm" ? " mk-btn-sm" : "";
  return (
    <a
      href={BOOK_DEMO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`mk-btn mk-btn-${variant}${sizeClass}`}
      id={id}
    >
      {showIcon && <Calendar size={16} aria-hidden="true" />}
      {label}
    </a>
  );
}

export type FaqItem = { q: string; a: React.ReactNode };

/** Accessible FAQ using native <details> — works without JavaScript. */
export function Faq({
  items,
  title = "Questions teams ask first.",
  lead,
  showBookCall = true,
}: {
  items: FaqItem[];
  title?: string;
  lead?: React.ReactNode;
  showBookCall?: boolean;
}) {
  return (
    <div className="mk-faq">
      <div className="mk-reveal">
        <p className="mk-eyebrow">FAQ</p>
        <h2 className="mk-h2">{title}</h2>
        <p className="mk-lead">
          {lead ?? "Still have questions? Talk it through with the DysoSphere team in a 30-minute call for your workload."}
        </p>
        {showBookCall && (
          <div className="mk-actions" style={{ marginTop: 24 }}>
            <BookDemoButton label="Book a demo" size="md" variant="secondary" showIcon id="faq-book-demo" />
          </div>
        )}
        <p className="mk-footnote" style={{ marginTop: 18 }}>
          Or email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="mk-link" style={{ fontSize: "0.86rem" }}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
      <div className="mk-faq-list">
        {items.map((item) => (
          <details key={item.q} className="mk-faq-item">
            <summary>
              {item.q}
              <ChevronDown size={20} aria-hidden="true" />
            </summary>
            <div className="mk-faq-answer">{item.a}</div>
          </details>
        ))}
      </div>
    </div>
  );
}

export function CtaBand({
  title = "Talk to us about your AI needs.",
  lead = "Tell us what you want AI to handle: software + harness on your hardware, or hardware installed in your office. We reply within one business day.",
  primaryLabel = "Get started",
  primaryHref = GET_STARTED_HREF,
}: {
  title?: React.ReactNode;
  lead?: React.ReactNode;
  primaryLabel?: string;
  primaryHref?: string;
}) {
  return (
    <section className="mk-section-tight" aria-labelledby="cta-title">
      <div className="mk-container">
        <div className="mk-cta mk-reveal">
          <AsciiCtaCanvas />
          <div className="mk-cta-content">
            <h2 className="mk-h2" id="cta-title">
              {title}
            </h2>
            <p className="mk-lead">{lead}</p>
            <div className="mk-actions">
              <GetStartedButton label={primaryLabel} href={primaryHref} id="cta-get-started" />
              <BookDemoButton label="Book a demo" variant="secondary" id="cta-book-demo" />
            </div>
            <p className="mk-cta-note">
              {CITIES_LABEL} · Prefer email? Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and a
              founder will reply personally.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Future video embed slot — stays completely hidden until a URL is added in site.ts. */
export function VideoSlot({ url, title }: { url: string; title: string }) {
  if (!url) return null;
  return (
    <div className="mk-video-wrap">
      <iframe
        src={url}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
