import type { NextConfig } from "next";

const AI_SERVER_URL = process.env.AI_SERVER_URL || "http://127.0.0.1:8001";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      // Live browser view WebSocket (BFF/dev mode). Route Handlers can't hold
      // WebSockets, so proxy the upgrade straight to the AI server.
      {
        source: "/api/ai/ws/browser/:path*",
        destination: `${AI_SERVER_URL}/ws/browser/:path*`,
      },
    ];
  },
  // Clean redirects for legacy & consolidated marketing routes.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/contact", destination: "/get-started", permanent: true },
      { source: "/contact.html", destination: "/get-started", permanent: true },
      { source: "/product", destination: "/#platform", permanent: true },
      { source: "/product.html", destination: "/#platform", permanent: true },
      { source: "/solutions", destination: "/#use-cases", permanent: true },
      { source: "/solutions.html", destination: "/#use-cases", permanent: true },
    ];
  },
};

export default nextConfig;
