import { ImageResponse } from "next/og";

export const alt = "DysoSphere | Your own AI team, working inside your office.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(145deg, #07080b 0%, #0d1322 55%, #07080b 100%)",
          color: "#f3f5f8",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#3ddc84",
            }}
          />
          <span style={{ fontSize: 24, color: "#a9b1bf", letterSpacing: 1 }}>
            DYSOSPHERE · FULL-STACK PRIVATE AI
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 960 }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.06, letterSpacing: -2 }}>
            Your own AI team, working inside your office.
          </div>
          <div style={{ fontSize: 28, color: "#a9b1bf", lineHeight: 1.45 }}>
            Software + agent harness on your server, or hardware installed in your office. Your files stay private, with
            no token bills.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#6d7586" }}>
          <span>30-day office pilots from ₹50,000 · 100% refundable</span>
          <span style={{ color: "#5c93ff" }}>dysosphere.ai</span>
        </div>
      </div>
    ),
    { ...size },
  );
}

