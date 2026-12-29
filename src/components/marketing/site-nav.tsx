"use client";

// ============================================================================
// Marketing navigation — RouterPlus-style top pilot bar + clean sticky nav,
// preserving the Sphere AI / SphereX Storage sign-in dropdown for existing users.
// ============================================================================

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, HardDrive, Menu, MessageSquare, X } from "lucide-react";
import { DSLogo } from "@/components/ui/ds-logo";
import { BOOK_DEMO_URL, GET_STARTED_HREF, NAV_LINKS } from "./site";

const SIGN_IN_OPTIONS = [
  {
    service: "ai",
    title: "Sphere AI",
    desc: "Chat, agents and automations",
    Icon: MessageSquare,
  },
  {
    service: "nas",
    title: "SphereX Storage",
    desc: "Files, photos, sharing and sync",
    Icon: HardDrive,
  },
] as const;

function rememberService(service: string) {
  try {
    localStorage.setItem("spherex_service", service);
    localStorage.setItem("spherex_server", window.location.origin);
  } catch {
    /* storage unavailable — non-critical */
  }
}

export function SiteNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const signInRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setSignInOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!signInOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!signInRef.current?.contains(e.target as Node)) setSignInOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSignInOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [signInOpen]);

  const isActive = (href: string) => !href.startsWith("/#") && (pathname === href || pathname.startsWith(`${href}/`));

  return (
    <>
      {bannerVisible && (
        <div className="mk-banner" role="region" aria-label="Pilot offer">
          <div className="mk-container mk-banner-inner">
            <span className="mk-banner-tag">Pilot</span>
            <p className="mk-banner-text">
              30-day office pilots from <strong>₹25,000</strong> (your server) or <strong>₹50,000</strong> (with our hardware). Full refund if goals miss.
            </p>
            <Link href={`${GET_STARTED_HREF}?plan=pilot`} className="mk-banner-link" id="banner-pilot">
              Get started <ArrowRight size={13} />
            </Link>
            <button
              type="button"
              className="mk-banner-close"
              aria-label="Dismiss announcement"
              onClick={() => setBannerVisible(false)}
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      <header className="mk-nav" data-scrolled={scrolled} data-open={open}>
        <div className="mk-container mk-nav-inner">
          <Link href="/" className="mk-logo" aria-label="DysoSphere home" id="nav-logo">
            <DSLogo size={20} className="mk-logo-mark" />
            <span>DysoSphere</span>
          </Link>

          <nav aria-label="Main" className="mk-nav-links">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                id={`nav-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                aria-current={isActive(l.href) ? "page" : undefined}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="mk-nav-actions">
            <div className="mk-signin" ref={signInRef}>
              <button
                type="button"
                className="mk-btn mk-btn-ghost mk-btn-sm"
                aria-haspopup="menu"
                aria-expanded={signInOpen}
                onClick={() => setSignInOpen((v) => !v)}
                id="nav-signin"
              >
                Login <ChevronDown size={14} />
              </button>
              {signInOpen && (
                <div className="mk-signin-menu" role="menu">
                  {SIGN_IN_OPTIONS.map(({ service, title, desc, Icon }) => (
                    <a
                      key={service}
                      role="menuitem"
                      href={`/login?service=${service}`}
                      onClick={() => rememberService(service)}
                      id={`nav-signin-${service}`}
                    >
                      <Icon size={18} />
                      <div>
                        <strong>{title}</strong>
                        <span>{desc}</span>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href={BOOK_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mk-btn mk-btn-secondary mk-btn-sm"
              id="nav-book-demo"
            >
              Book a demo
            </a>

            <Link href={GET_STARTED_HREF} className="mk-btn mk-btn-primary mk-btn-sm" id="nav-get-started">
              Get started
            </Link>
          </div>

          <button
            type="button"
            className="mk-nav-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            id="nav-toggle"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div className="mk-mobile-menu">
          <Link
            href="/"
            className="mk-mobile-link"
            aria-current={pathname === "/" ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            Home
          </Link>
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="mk-mobile-link"
              aria-current={isActive(l.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <div className="mk-mobile-signin" aria-label="Sign in options">
            {SIGN_IN_OPTIONS.map(({ service, title, Icon }) => (
              <a
                key={service}
                href={`/login?service=${service}`}
                onClick={() => rememberService(service)}
                id={`mobile-signin-${service}`}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{title}</span>
              </a>
            ))}
          </div>
          <div className="mk-actions">
            <a
              href={BOOK_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mk-btn mk-btn-secondary"
              onClick={() => setOpen(false)}
            >
              Book a demo
            </a>
            <Link href={GET_STARTED_HREF} className="mk-btn mk-btn-primary" onClick={() => setOpen(false)}>
              Get started <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
