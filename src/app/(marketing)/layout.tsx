// ============================================================================
// (marketing) layout — public website (/, /get-started, /security, /about,
// /privacy, /terms). The SphereX web app lives in other route groups.
// ============================================================================

import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import { SiteNav } from "@/components/marketing/site-nav";
import { SiteFooter } from "@/components/marketing/site-footer";
import { AskAssistant } from "@/components/marketing/ask-assistant";
import { SITE_URL } from "@/components/marketing/site";
import "./marketing.css";

const display = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "DysoSphere | Full-Stack Private AI for Your Business",
    template: "%s | DysoSphere",
  },
  description:
    "Your own AI team, working inside your office. Software + agent harness on your hardware, or a complete setup installed in your office. No cloud leaks, no token bills.",
  applicationName: "DysoSphere",
  keywords: [
    "full-stack private AI",
    "on-premise AI India",
    "private AI agents",
    "AI agent harness",
    "DPDP compliant AI",
    "offline document AI",
    "WhatsApp AI receptionist",
    "private ChatGPT for business",
    "Bengaluru",
    "Mumbai",
  ],
  openGraph: {
    type: "website",
    siteName: "DysoSphere",
    url: SITE_URL,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#07080b",
};

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`mk ${display.variable}`}>
      <a href="#main" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <SiteNav />
      <main id="main">{children}</main>
      <SiteFooter />
      <AskAssistant />
    </div>
  );
}
