// ============================================================================
// Marketing site constants — single source of truth for nav, CTAs, pricing,
// contacts, and future media/social slots.
// ============================================================================

export const SITE_URL = "https://dysosphere.ai";

export const CONTACT_EMAIL = "contact@dysosphere.ai";

export const GET_STARTED_HREF = "/get-started";

export const BOOK_DEMO_URL = "https://cal.com/sriram-marisetty-qgw5cj/30min";

export const CITIES_LABEL = "Based in Bengaluru & Mumbai";
export const EVENT_PROOF_LABEL = "Exhibited at Bharat AI Innovation 2026";
export const REPLY_PROMISE = "We reply within one business day.";

export const FOUNDERS = [
  { name: "Akash P", initials: "AP", role: "Co-Founder", email: "akash.pahariya@dysosphere.ai" },
  { name: "Mayank S", initials: "MS", role: "Co-Founder", email: "mayank.sensharma@dysosphere.ai" },
  { name: "Sriram M", initials: "SM", role: "Co-Founder", email: "sriram.marisetty@dysosphere.ai" },
] as const;

export const NAV_LINKS = [
  { href: "/#use-cases", label: "Use cases" },
  { href: "/#industries", label: "Industries" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/security", label: "Security" },
  { href: "/about", label: "About" },
] as const;

export const DEPLOYMENT_PATHS = [
  {
    id: "full-stack",
    title: "I want the full stack",
    shortLabel: "Full stack",
    desc: "Private hardware + SphereX OS + custom AI agents, installed and managed inside your office.",
  },
  {
    id: "software",
    title: "I have hardware, I need the software",
    shortLabel: "Software + harness",
    desc: "SphereX OS, agent harness and custom workflows deployed on your existing servers or workstations.",
  },
] as const;

export const USE_CASE_CHIPS = [
  "Document search & cited Q&A",
  "24×7 WhatsApp / customer replies",
  "Invoice, PO & Tally automation",
  "Automated reports & briefings",
  "Custom AI models (ML) for accuracy",
  "Private ChatGPT for our team",
  "Something else",
] as const;

// Future slots — remain hidden on the site while empty.
export const VIDEO_URLS = {
  overview: "",
  offlineDemo: "",
} as const;

export const SOCIAL_LINKS = {
  linkedin: "",
  youtube: "",
  instagram: "",
} as const;
