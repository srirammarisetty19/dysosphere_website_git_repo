"use client";

// ============================================================================
// Element 2 — 6-Tab Complex Multi-Step Operational Workflows Canvas Stage.
// Each tab renders a live 60fps multi-node pipeline (horizontal on desktop/
// tablet >= 460px, vertical on phones < 460px) showing parallel agents,
// custom AI (ML) plugins, branching logic, and human approval gates.
// ============================================================================

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CalendarClock,
  Cpu,
  FileSearch,
  Lock,
  MessageCircle,
  ReceiptText,
  ShieldCheck,
} from "lucide-react";

type TabId = "audit" | "finance" | "whatsapp" | "agents" | "custom-ml" | "approvals";

type TabDef = {
  id: TabId;
  Icon: typeof FileSearch;
  title: string;
  tag: string;
  badge: string;
  flowIn: string;
  flowOut: string;
  readoutMeta: string;
};

const TABS: TabDef[] = [
  {
    id: "audit",
    Icon: FileSearch,
    title: "Contract & doc review",
    tag: "Multi-doc audit · Page cited",
    badge: "MULTI-DOC AUDIT · INTERNET OFF",
    flowIn: "“Check 2025 vendor contracts against our risk checklist”",
    flowOut: "4 uncapped liability clauses flagged (p. 6, p. 11) + Word redline",
    readoutMeta: "Works internet OFF · 0 bytes to cloud · Exact page cited",
  },
  {
    id: "finance",
    Icon: ReceiptText,
    title: "Invoice & Tally matching",
    tag: "3-way PO + GST check",
    badge: "3-WAY RECONCILIATION · APPROVAL GATE",
    flowIn: "184 vendor bills + POs + GST ledger dropped in folder",
    flowOut: "179 matched automatically · 5 price/GST mismatches queued for sign-off",
    readoutMeta: "3-way PO/Bill/GST check · Human sign-off before Tally entry",
  },
  {
    id: "whatsapp",
    Icon: MessageCircle,
    title: "WhatsApp triage & booking",
    tag: "Urgency check · 11s reply",
    badge: "WHATSAPP TRIAGE & BOOKING · 24×7",
    flowIn: "9:42 PM Hinglish message + uploaded lab slip",
    flowOut: "Triaged normal · 10:15 AM booked · 8 AM brief + follow-up queued",
    readoutMeta: "11s reply · Eng & Hinglish · Patient/client records stay local",
  },
  {
    id: "agents",
    Icon: CalendarClock,
    title: "Overnight ops & briefings",
    tag: "3 parallel agents · 8 AM",
    badge: "MULTI-AGENT OPS · ₹0 TOKEN BILLS",
    flowIn: "06:00 overnight run across ERP, inbox & vendor portals",
    flowOut: "3 overdue bills (₹4.2L) + 3 vendor quotes + draft follow-ups ready",
    readoutMeta: "3 parallel local agents · Approval before send · ₹0 tokens",
  },
  {
    id: "custom-ml",
    Icon: Cpu,
    title: "Custom AI model plugins",
    tag: "Trained on your data · ML",
    badge: "CUSTOM AI (ML) + LOCAL AGENT · PRIVATE WEIGHTS",
    flowIn: "Agent calls your trained AI model instead of guessing",
    flowOut: "Consistent routing, scoring & extraction · You own the trained model",
    readoutMeta: "Trained on your past records · Runs in ms locally · Zero cloud",
  },
  {
    id: "approvals",
    Icon: ShieldCheck,
    title: "Approval-gated actions",
    tag: "ERP & mail · 1-click sign-off",
    badge: "APPROVAL-GATED TOOLS · DEPT RBAC",
    flowIn: "“Draft renewal quotes for 12 expiring accounts & queue emails”",
    flowOut: "12 quotes built from price sheet · waiting 1-click manager approval",
    readoutMeta: "Per-department RBAC · Immutable audit log · Zero unapproved sends",
  },
];

type NodeTone = "neutral" | "ml" | "blue" | "green" | "amber";

const TONE_STYLE: Record<NodeTone, { fill: string; stroke: string; sub: string }> = {
  neutral: { fill: "#101521", stroke: "rgba(255, 255, 255, 0.14)", sub: "#8c96a8" },
  ml: { fill: "rgba(18, 42, 54, 0.96)", stroke: "rgba(98, 230, 244, 0.62)", sub: "#62e6f4" },
  blue: { fill: "rgba(20, 34, 64, 0.96)", stroke: "rgba(92, 147, 255, 0.65)", sub: "#7aa7ff" },
  green: { fill: "rgba(14, 38, 28, 0.95)", stroke: "rgba(61, 220, 132, 0.52)", sub: "#3ddc84" },
  amber: { fill: "rgba(44, 33, 14, 0.95)", stroke: "rgba(255, 194, 75, 0.52)", sub: "#ffc24b" },
};

export function BuiltStage() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const activeRef = useRef(active);
  const redrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    activeRef.current = active;
    redrawRef.current?.();
  }, [active]);

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!auto) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % TABS.length), 8000);
    return () => window.clearInterval(id);
  }, [auto]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 640;
    let h = 340;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let visible = true;
    let rafId = 0;
    const start = performance.now();

    const resize = () => {
      const host = canvas.parentElement ?? canvas;
      const r = host.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) return;
      w = Math.max(200, Math.round(r.width));
      h = Math.max(260, Math.round(r.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };
    resize();

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const onWinResize = () => {
      resize();
      draw(performance.now());
    };
    window.addEventListener("resize", onWinResize);
    window.addEventListener("orientationchange", onWinResize);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible && !rafId && !reducedMotion) rafId = requestAnimationFrame(loop);
      },
      { threshold: 0.05 },
    );
    io.observe(stage);

    const rr = (x: number, y: number, bw: number, bh: number, rad: number) => {
      ctx.beginPath();
      ctx.moveTo(x + rad, y);
      ctx.arcTo(x + bw, y, x + bw, y + bh, rad);
      ctx.arcTo(x + bw, y + bh, x, y + bh, rad);
      ctx.arcTo(x, y + bh, x, y, rad);
      ctx.arcTo(x, y, x + bw, y, rad);
      ctx.closePath();
    };

    const cubicPt = (
      p0: [number, number],
      p1: [number, number],
      p2: [number, number],
      p3: [number, number],
      t: number,
    ): [number, number] => {
      const u = 1 - t;
      return [
        u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
        u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
      ];
    };

    const drawPipe = (
      p0: [number, number],
      p3: [number, number],
      vertical: boolean,
      t: number,
      offset: number,
      dotColor = "#62e6f4",
      lineColor = "rgba(92, 147, 255, 0.34)",
      dashed = false,
      dots = 2,
    ) => {
      const p1: [number, number] = vertical
        ? [p0[0], p0[1] + (p3[1] - p0[1]) * 0.55]
        : [p0[0] + (p3[0] - p0[0]) * 0.55, p0[1]];
      const p2: [number, number] = vertical
        ? [p3[0], p3[1] - (p3[1] - p0[1]) * 0.55]
        : [p3[0] - (p3[0] - p0[0]) * 0.55, p3[1]];

      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]);
      ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1.3;
      if (dashed) ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      for (let k = 0; k < dots; k++) {
        const prog = (t * 0.44 + offset + k / dots) % 1;
        const [px, py] = cubicPt(p0, p1, p2, p3, prog);
        ctx.beginPath();
        ctx.arc(px, py, 2.7, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(px, py, 6.2, 0, Math.PI * 2);
        ctx.fillStyle = dotColor === "#3ddc84"
          ? "rgba(61, 220, 132, 0.18)"
          : dotColor === "#ffc24b"
            ? "rgba(255, 194, 75, 0.18)"
            : "rgba(98, 230, 244, 0.18)";
        ctx.fill();
      }
    };

    const drawNode = (
      cx: number,
      cy: number,
      bw: number,
      bh: number,
      title: string,
      sub: string,
      tone: NodeTone = "neutral",
      pill?: string,
    ) => {
      const x = cx - bw / 2;
      const y = cy - bh / 2;
      const st = TONE_STYLE[tone];
      rr(x, y, bw, bh, 10);
      ctx.fillStyle = st.fill;
      ctx.fill();
      ctx.strokeStyle = st.stroke;
      ctx.lineWidth = tone === "neutral" ? 1 : 1.25;
      ctx.stroke();

      ctx.save();
      ctx.beginPath();
      ctx.rect(x + 5, y + 3, Math.max(10, bw - 10), bh - 6);
      ctx.clip();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const tight = bw < 108;
      if (pill && bh >= 56) {
        ctx.font = '600 7.6px "JetBrains Mono", monospace';
        ctx.fillStyle = st.sub;
        ctx.fillText(pill, cx, y + 12);
        ctx.font = `600 ${tight ? 10 : 11.2}px Inter, system-ui, sans-serif`;
        ctx.fillStyle = "#f8fafc";
        ctx.fillText(title, cx, cy + 1);
        ctx.font = `500 ${tight ? 8 : 8.8}px "JetBrains Mono", monospace`;
        ctx.fillStyle = st.sub;
        ctx.fillText(sub, cx, y + bh - 12);
      } else {
        ctx.font = `600 ${tight ? 10 : 11.2}px Inter, system-ui, sans-serif`;
        ctx.fillStyle = "#f8fafc";
        ctx.fillText(title, cx, cy - 8);
        ctx.font = `500 ${tight ? 8 : 8.8}px "JetBrains Mono", monospace`;
        ctx.fillStyle = st.sub;
        ctx.fillText(sub, cx, cy + 9);
      }
      ctx.restore();
    };

    // ── 1. Multi-Doc Audit & Redline ──────────────────────────────────────
    const drawAudit = (t: number) => {
      const mobile = w < 460;
      if (mobile) {
        const pad = 14;
        const iw = w - pad * 2;
        const half = (iw - 10) / 2;
        const y1 = 44;
        const y2 = 122;
        const y3 = 200;
        const y4 = h - 42;
        const cx = w / 2;

        drawPipe([pad + half / 2, y1 + 22], [cx - 24, y2 - 23], true, t, 0.0, "#62e6f4");
        drawPipe([pad + half + 10 + half / 2, y1 + 22], [cx + 24, y2 - 23], true, t, 0.2, "#62e6f4");
        drawPipe([cx, y2 + 23], [cx, y3 - 26], true, t, 0.4, "#62e6f4");
        drawPipe([cx - 24, y3 + 26], [pad + half / 2, y4 - 22], true, t, 0.65, "#3ddc84", "rgba(61,220,132,0.34)");
        drawPipe([cx + 24, y3 + 26], [pad + half + 10 + half / 2, y4 - 22], true, t, 0.8, "#3ddc84", "rgba(61,220,132,0.34)");

        drawNode(pad + half / 2, y1, half, 44, "50K PDFs", "Local folder", "neutral");
        drawNode(pad + half + 10 + half / 2, y1, half, 44, "2025 Rules", "Risk checklist", "neutral");
        drawNode(cx, y2, Math.min(iw, 210), 46, "Local OCR + Index", "Works internet OFF", "blue");
        drawNode(cx, y3, Math.min(iw, 224), 52, "Clause AI (ML)", "Trained risk scorer", "ml");
        drawNode(pad + half / 2, y4, half, 44, "4 Cited Risks", "p. 6 · p. 11", "green");
        drawNode(pad + half + 10 + half / 2, y4, half, 44, "Word Redline", "Draft ready", "green");
        return;
      }

      const c1 = w * 0.14;
      const c2 = w * 0.38;
      const c3 = w * 0.62;
      const c4 = w * 0.86;
      const bw = Math.min(126, w * 0.2);
      const cy = h / 2;

      drawPipe([c1 + bw / 2, cy - 48], [c2 - bw / 2, cy - 10], false, t, 0.0, "#62e6f4");
      drawPipe([c1 + bw / 2, cy + 48], [c2 - bw / 2, cy + 10], false, t, 0.22, "#62e6f4");
      drawPipe([c2 + bw / 2, cy], [c3 - bw / 2, cy], false, t, 0.42, "#62e6f4");
      drawPipe([c3 + bw / 2, cy - 10], [c4 - bw / 2, cy - 48], false, t, 0.68, "#3ddc84", "rgba(61,220,132,0.34)");
      drawPipe([c3 + bw / 2, cy + 10], [c4 - bw / 2, cy + 48], false, t, 0.84, "#3ddc84", "rgba(61,220,132,0.34)");

      drawNode(c1, cy - 48, bw, 52, "50K PDFs", "Scans & contracts", "neutral");
      drawNode(c1, cy + 48, bw, 52, "2025 Rules", "Risk checklist", "neutral");
      drawNode(c2, cy, bw, 60, "OCR + Index", "Local vector DB", "blue");
      drawNode(c3, cy, bw, 66, "Clause AI", "Custom ML scorer", "ml", "CUSTOM AI · ML");
      drawNode(c4, cy - 48, bw, 52, "4 Risks Cited", "p. 6 · p. 11", "green");
      drawNode(c4, cy + 48, bw, 52, "Word Redline", "Draft ready", "green");
    };

    // ── 2. Invoice, PO & Tally 3-Way Matching ─────────────────────────────
    const drawFinance = (t: number) => {
      const mobile = w < 460;
      if (mobile) {
        const pad = 12;
        const iw = w - pad * 2;
        const third = (iw - 14) / 3;
        const half = (iw - 10) / 2;
        const cx = w / 2;
        const y1 = 42;
        const y2 = 118;
        const y3 = 196;
        const y4 = h - 42;

        [0, 1, 2].forEach((i) => {
          const nx = pad + third / 2 + i * (third + 7);
          drawPipe([nx, y1 + 21], [cx + (i - 1) * 28, y2 - 24], true, t, i * 0.14, "#62e6f4", undefined, false, 1);
        });
        drawPipe([cx, y2 + 24], [cx, y3 - 24], true, t, 0.4, "#5c93ff");
        drawPipe([cx - 24, y3 + 24], [pad + half / 2, y4 - 22], true, t, 0.65, "#3ddc84", "rgba(61,220,132,0.36)");
        drawPipe([cx + 24, y3 + 24], [pad + half + 10 + half / 2, y4 - 22], true, t, 0.8, "#ffc24b", "rgba(255,194,75,0.36)");

        drawNode(pad + third / 2, y1, third, 42, "Bills", "184 PDFs", "neutral");
        drawNode(pad + third + 7 + third / 2, y1, third, 42, "POs", "ERP list", "neutral");
        drawNode(pad + (third + 7) * 2 + third / 2, y1, third, 42, "GST CSV", "Ledger", "neutral");
        drawNode(cx, y2, Math.min(iw, 224), 48, "Bill Reader AI (ML)", "Extracts GST & line items", "ml");
        drawNode(cx, y3, Math.min(iw, 224), 48, "3-Way Match Agent", "PO vs Bill vs GST", "blue");
        drawNode(pad + half / 2, y4, half, 44, "179 Matched", "Draft Tally entry", "green");
        drawNode(pad + half + 10 + half / 2, y4, half, 44, "5 Flagged", "Finance sign-off", "amber");
        return;
      }

      const c1 = w * 0.13;
      const c2 = w * 0.37;
      const c3 = w * 0.62;
      const c4 = w * 0.86;
      const bw = Math.min(126, w * 0.2);
      const cy = h / 2;

      [-70, 0, 70].forEach((dy, idx) => {
        drawPipe([c1 + bw / 2, cy + dy], [c2 - bw / 2, cy + dy * 0.25], false, t, idx * 0.15, "#62e6f4", undefined, false, 1);
      });
      drawPipe([c2 + bw / 2, cy], [c3 - bw / 2, cy], false, t, 0.42, "#5c93ff");
      drawPipe([c3 + bw / 2, cy - 12], [c4 - bw / 2, cy - 48], false, t, 0.68, "#3ddc84", "rgba(61,220,132,0.36)");
      drawPipe([c3 + bw / 2, cy + 12], [c4 - bw / 2, cy + 48], false, t, 0.82, "#ffc24b", "rgba(255,194,75,0.36)");

      drawNode(c1, cy - 70, bw, 46, "Vendor Bills", "184 PDFs", "neutral");
      drawNode(c1, cy, bw, 46, "Purchase Orders", "Local ERP", "neutral");
      drawNode(c1, cy + 70, bw, 46, "GST Ledger", "Monthly CSV", "neutral");
      drawNode(c2, cy, bw, 66, "Bill Reader AI", "Clean JSON fields", "ml", "CUSTOM AI · ML");
      drawNode(c3, cy, bw, 62, "3-Way Match", "PO · Bill · GST", "blue");
      drawNode(c4, cy - 48, bw, 52, "179 Matched", "Draft Tally entry", "green");
      drawNode(c4, cy + 48, bw, 52, "5 Mismatches", "Finance sign-off", "amber");
    };

    // ── 3. WhatsApp Intake, Urgency Triage & Escalation ───────────────────
    const drawWhatsapp = (t: number) => {
      const mobile = w < 460;
      if (mobile) {
        const pad = 14;
        const iw = w - pad * 2;
        const half = (iw - 10) / 2;
        const cx = w / 2;
        const y1 = 42;
        const y2 = 118;
        const y3 = 196;
        const y4 = h - 42;

        drawPipe([cx, y1 + 22], [cx, y2 - 24], true, t, 0.0, "#62e6f4");
        drawPipe([cx, y2 + 24], [cx, y3 - 24], true, t, 0.3, "#5c93ff");
        drawPipe([cx - 24, y3 + 24], [pad + half / 2, y4 - 22], true, t, 0.62, "#3ddc84", "rgba(61,220,132,0.36)");
        drawPipe([cx + 24, y3 + 24], [pad + half + 10 + half / 2, y4 - 22], true, t, 0.78, "#ffc24b", "rgba(255,194,75,0.36)");

        drawNode(cx, y1, Math.min(iw, 224), 44, "9:42 PM WhatsApp", "Hinglish + lab slip", "neutral");
        drawNode(cx, y2, Math.min(iw, 224), 48, "Urgency AI (ML)", "Scores intent & priority", "ml");
        drawNode(cx, y3, Math.min(iw, 224), 48, "SphereX Agent", "Slots + local records", "blue");
        drawNode(pad + half / 2, y4, half, 44, "Normal: 11s Book", "Slot + CRM sync", "green");
        drawNode(pad + half + 10 + half / 2, y4, half, 44, "Urgent: Escalate", "Alerts on-call", "amber");
        return;
      }

      const c1 = w * 0.13;
      const c2 = w * 0.37;
      const c3 = w * 0.62;
      const c4 = w * 0.86;
      const bw = Math.min(126, w * 0.2);
      const cy = h / 2;

      drawPipe([c1 + bw / 2, cy], [c2 - bw / 2, cy], false, t, 0.0, "#62e6f4");
      drawPipe([c2 + bw / 2, cy], [c3 - bw / 2, cy], false, t, 0.3, "#5c93ff");
      drawPipe([c3 + bw / 2, cy - 12], [c4 - bw / 2, cy - 48], false, t, 0.62, "#3ddc84", "rgba(61,220,132,0.36)");
      drawPipe([c3 + bw / 2, cy + 12], [c4 - bw / 2, cy + 48], false, t, 0.78, "#ffc24b", "rgba(255,194,75,0.36)");

      drawNode(c1, cy, bw, 58, "9:42 PM WA", "Hinglish + slip", "neutral");
      drawNode(c2, cy, bw, 66, "Urgency AI", "Triage + intent", "ml", "CUSTOM AI · ML");
      drawNode(c3, cy, bw, 60, "SphereX Agent", "Slots + records", "blue");
      drawNode(c4, cy - 48, bw, 52, "11s Booked", "CRM + 8 AM brief", "green");
      drawNode(c4, cy + 48, bw, 52, "Urgent Alert", "On-call staff", "amber");
    };

    // ── 4. Multi-Agent Overnight Ops & Briefings ──────────────────────────
    const drawAgents = (t: number) => {
      const mobile = w < 460;
      if (mobile) {
        const pad = 12;
        const iw = w - pad * 2;
        const third = (iw - 14) / 3;
        const cx = w / 2;
        const y1 = 42;
        const y2 = 120;
        const y3 = 198;
        const y4 = h - 42;

        [0, 1, 2].forEach((i) => {
          const nx = pad + third / 2 + i * (third + 7);
          drawPipe([cx + (i - 1) * 26, y1 + 21], [nx, y2 - 23], true, t, i * 0.14, "#62e6f4", undefined, false, 1);
          drawPipe([nx, y2 + 23], [cx + (i - 1) * 26, y3 - 23], true, t, 0.35 + i * 0.14, "#5c93ff", undefined, false, 1);
        });
        drawPipe([cx, y3 + 23], [cx, y4 - 22], true, t, 0.72, "#3ddc84", "rgba(61,220,132,0.36)");

        drawNode(cx, y1, Math.min(iw, 210), 42, "6:00 AM Schedule", "Runs overnight · ₹0 tokens", "neutral");
        drawNode(pad + third / 2, y2, third, 46, "Vendor Web", "3 quotes", "blue");
        drawNode(pad + third + 7 + third / 2, y2, third, 46, "ERP Bills", "₹4.2L due", "blue");
        drawNode(pad + (third + 7) * 2 + third / 2, y2, third, 46, "Inbox", "Digest", "blue");
        drawNode(cx, y3, Math.min(iw, 224), 46, "Synthesis Agent", "Ranks risks + drafts replies", "ml");
        drawNode(cx, y4, Math.min(iw, 236), 44, "8:00 AM Executive Brief", "Ready for 1-click send", "green");
        return;
      }

      const c1 = w * 0.13;
      const c2 = w * 0.38;
      const c3 = w * 0.63;
      const c4 = w * 0.87;
      const bw = Math.min(126, w * 0.2);
      const cy = h / 2;

      [-72, 0, 72].forEach((dy, idx) => {
        drawPipe([c1 + bw / 2, cy + dy * 0.22], [c2 - bw / 2, cy + dy], false, t, idx * 0.15, "#62e6f4", undefined, false, 1);
        drawPipe([c2 + bw / 2, cy + dy], [c3 - bw / 2, cy + dy * 0.22], false, t, 0.38 + idx * 0.15, "#5c93ff", undefined, false, 1);
      });
      drawPipe([c3 + bw / 2, cy], [c4 - bw / 2, cy], false, t, 0.72, "#3ddc84", "rgba(61,220,132,0.36)");

      drawNode(c1, cy, bw, 58, "6:00 AM Cron", "₹0 token cost", "neutral");
      drawNode(c2, cy - 72, bw, 46, "Vendor Agent", "Live price check", "blue");
      drawNode(c2, cy, bw, 46, "ERP Agent", "3 overdue (₹4.2L)", "blue");
      drawNode(c2, cy + 72, bw, 46, "Inbox Agent", "Urgent threads", "blue");
      drawNode(c3, cy, bw, 62, "Brief Agent", "Ranks + drafts", "ml");
      drawNode(c4, cy, bw, 62, "8:00 AM Brief", "Summary + drafts", "green");
    };

    // ── 5. Custom AI (ML) Models Plugged Into Local Agents ────────────────
    const drawCustomMl = (t: number) => {
      const mobile = w < 460;
      if (mobile) {
        const pad = 14;
        const iw = w - pad * 2;
        const half = (iw - 10) / 2;
        const cx = w / 2;
        const y1 = 42;
        const y2 = 122;
        const y3 = 202;
        const y4 = h - 42;

        drawPipe([pad + half / 2, y1 + 22], [cx - 26, y2 - 26], true, t, 0.0, "#62e6f4", "rgba(98,230,244,0.36)");
        drawPipe([pad + half + 10 + half / 2, y1 + 22], [cx + 28, y3 - 24], true, t, 0.25, "#5c93ff");
        drawPipe([cx - 12, y2 + 26], [cx - 12, y3 - 24], true, t, 0.48, "#62e6f4", "rgba(98,230,244,0.42)", false, 1);
        drawPipe([cx, y3 + 24], [cx, y4 - 22], true, t, 0.72, "#3ddc84", "rgba(61,220,132,0.38)");

        drawNode(pad + half / 2, y1, half, 44, "Your Past Data", "Stays private", "neutral");
        drawNode(pad + half + 10 + half / 2, y1, half, 44, "Live Task", "New file / query", "neutral");
        drawNode(cx, y2, Math.min(iw, 232), 52, "Custom AI Model (ML)", "Trained on your work · 15ms", "ml");
        drawNode(cx, y3, Math.min(iw, 232), 48, "SphereX Local Agent", "Calls model + cites proof", "blue");
        drawNode(cx, y4, Math.min(iw, 236), 44, "Higher-Accuracy Action", "You own model weights", "green");
        return;
      }

      // Desktop: Top private training track plugs directly into bottom live agent track
      const c1 = w * 0.14;
      const c2 = w * 0.44;
      const c3 = w * 0.78;
      const bw = Math.min(144, w * 0.23);
      const topY = h * 0.27;
      const botY = h * 0.73;

      // Training track (top)
      drawPipe([c1 + bw / 2, topY], [c2 - bw / 2, topY], false, t, 0.0, "#62e6f4", "rgba(98,230,244,0.36)");
      // Plugin connection from Custom AI (ML) down into Local Agent
      drawPipe([c2, topY + 34], [c2, botY - 32], true, t, 0.32, "#62e6f4", "rgba(98,230,244,0.48)", false, 2);
      // Live task track (bottom)
      drawPipe([c1 + bw / 2, botY], [c2 - bw / 2, botY], false, t, 0.15, "#5c93ff");
      drawPipe([c2 + bw / 2, botY], [c3 - bw / 2, botY], false, t, 0.65, "#3ddc84", "rgba(61,220,132,0.38)");

      // Subtle dashed perimeter around Custom AI + Agent
      rr(c2 - bw / 2 - 14, topY - 42, bw + 28, botY - topY + 84, 16);
      ctx.strokeStyle = "rgba(98, 230, 244, 0.22)";
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);

      drawNode(c1, topY, bw, 54, "Your Past Data", "Private training", "neutral");
      drawNode(c2, topY, bw, 66, "Custom AI (ML)", "15ms tool · your weights", "ml", "PLUGGED IN");
      drawNode(c1, botY, bw, 54, "Live Office Task", "PDF · WA · ERP", "neutral");
      drawNode(c2, botY, bw, 62, "SphereX Agent", "Calls ML + reasons", "blue");
      drawNode(c3, botY, bw, 62, "Accurate Action", "Structured + cited", "green");
      drawNode(c3, topY, bw, 52, "You Own Weights", "Zero cloud lock-in", "green");
      drawPipe([c2 + bw / 2, topY], [c3 - bw / 2, topY], false, t, 0.5, "#3ddc84", "rgba(61,220,132,0.28)", true, 1);
    };

    // ── 6. Approval-Gated Multi-Tool Execution ────────────────────────────
    const drawApprovals = (t: number) => {
      const mobile = w < 460;
      if (mobile) {
        const pad = 12;
        const iw = w - pad * 2;
        const third = (iw - 14) / 3;
        const cx = w / 2;
        const y1 = 42;
        const y2 = 120;
        const y3 = 198;
        const y4 = h - 42;

        [0, 1, 2].forEach((i) => {
          const nx = pad + third / 2 + i * (third + 7);
          drawPipe([cx + (i - 1) * 26, y1 + 21], [nx, y2 - 22], true, t, i * 0.14, "#5c93ff", undefined, false, 1);
          drawPipe([nx, y2 + 22], [cx + (i - 1) * 26, y3 - 24], true, t, 0.38 + i * 0.14, "#ffc24b", "rgba(255,194,75,0.34)", false, 1);
        });
        drawPipe([cx, y3 + 24], [cx, y4 - 22], true, t, 0.75, "#3ddc84", "rgba(61,220,132,0.38)");

        drawNode(cx, y1, Math.min(iw, 224), 42, "Staff Request", "Dept RBAC verified", "neutral");
        drawNode(pad + third / 2, y2, third, 44, "Prices", "Sheet", "blue");
        drawNode(pad + third + 7 + third / 2, y2, third, 44, "CRM", "12 accts", "blue");
        drawNode(pad + (third + 7) * 2 + third / 2, y2, third, 44, "Mail", "Drafts", "blue");
        drawNode(cx, y3, Math.min(iw, 228), 48, "1-Click Manager Gate", "Approve or edit before send", "amber");
        drawNode(cx, y4, Math.min(iw, 236), 44, "Executed + Audit Log", "Zero unapproved sends", "green");
        return;
      }

      const c1 = w * 0.13;
      const c2 = w * 0.38;
      const c3 = w * 0.63;
      const c4 = w * 0.87;
      const bw = Math.min(126, w * 0.2);
      const cy = h / 2;

      [-72, 0, 72].forEach((dy, idx) => {
        drawPipe([c1 + bw / 2, cy + dy * 0.22], [c2 - bw / 2, cy + dy], false, t, idx * 0.14, "#5c93ff", undefined, false, 1);
        drawPipe([c2 + bw / 2, cy + dy], [c3 - bw / 2, cy + dy * 0.22], false, t, 0.38 + idx * 0.14, "#ffc24b", "rgba(255,194,75,0.34)", false, 1);
      });
      drawPipe([c3 + bw / 2, cy], [c4 - bw / 2, cy], false, t, 0.74, "#3ddc84", "rgba(61,220,132,0.38)");

      drawNode(c1, cy, bw, 58, "Staff Request", "Dept RBAC check", "neutral");
      drawNode(c2, cy - 72, bw, 46, "Price Sheet", "Local rates", "blue");
      drawNode(c2, cy, bw, 46, "Local CRM", "12 renewals", "blue");
      drawNode(c2, cy + 72, bw, 46, "Mail Drafts", "12 quotes ready", "blue");
      drawNode(c3, cy, bw, 66, "Manager Gate", "Approve / Edit", "amber", "1-CLICK SIGN-OFF");
      drawNode(c4, cy, bw, 62, "Sent + Audit", "Immutable log", "green");
    };

    const draw = (now: number) => {
      const t = reducedMotion ? 2.5 : (now - start) / 1000;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      // Subtle hairline dot grid
      for (let gx = 16; gx < w; gx += 26) {
        for (let gy = 16; gy < h; gy += 26) {
          ctx.fillStyle = "rgba(148, 163, 184, 0.06)";
          ctx.fillRect(gx, gy, 1.2, 1.2);
        }
      }

      const tab = TABS[activeRef.current].id;
      if (tab === "audit") drawAudit(t);
      else if (tab === "finance") drawFinance(t);
      else if (tab === "whatsapp") drawWhatsapp(t);
      else if (tab === "agents") drawAgents(t);
      else if (tab === "custom-ml") drawCustomMl(t);
      else drawApprovals(t);

      ctx.restore();
    };

    redrawRef.current = () => draw(performance.now());

    const loop = (now: number) => {
      if (!visible) {
        rafId = 0;
        return;
      }
      draw(now);
      if (!reducedMotion) rafId = requestAnimationFrame(loop);
    };

    draw(performance.now());
    const initRaf = requestAnimationFrame(() => {
      resize();
      draw(performance.now());
    });
    if (!reducedMotion) rafId = requestAnimationFrame(loop);

    return () => {
      redrawRef.current = null;
      cancelAnimationFrame(initRaf);
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("resize", onWinResize);
      window.removeEventListener("orientationchange", onWinResize);
    };
  }, []);

  const current = TABS[active];

  return (
    <div className="mk-built" ref={stageRef}>
      <div className="mk-built-tabs" role="tablist" aria-label="SphereX multi-step office workflows">
        {TABS.map((tab, i) => {
          const isSelected = i === active;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`built-tab-${tab.id}`}
              aria-selected={isSelected}
              aria-controls="built-stage-panel"
              className="mk-built-tab"
              onClick={() => {
                setActive(i);
                setAuto(false);
              }}
            >
              <div className="mk-built-tab-head">
                <tab.Icon size={16} aria-hidden="true" />
                <strong>{tab.title}</strong>
              </div>
              <span className="mk-built-tab-tag mk-mono">{tab.tag}</span>
            </button>
          );
        })}
      </div>

      <div
        className="mk-built-stage"
        id="built-stage-panel"
        role="tabpanel"
        aria-labelledby={`built-tab-${current.id}`}
      >
        <div className="mk-built-bar">
          <span className="mk-mono">{current.badge}</span>
          <span className="mk-window-status mk-mono">
            <Lock size={12} /> Local
          </span>
        </div>

        <div className="mk-built-canvas-wrap">
          <canvas
            ref={canvasRef}
            className="mk-built-canvas"
            role="img"
            aria-label={`Live multi-step workflow diagram for ${current.title}`}
          />
        </div>

        <div className="mk-built-readout">
          <div className="mk-built-flow-strip">
            <span className="mk-built-flow-in">{current.flowIn}</span>
            <span className="mk-built-flow-sep" aria-hidden="true">
              <ArrowRight size={14} />
            </span>
            <strong className="mk-built-flow-out">{current.flowOut}</strong>
          </div>
          <span className="mk-msg-src mk-mono">
            <Lock size={11} aria-hidden="true" /> {current.readoutMeta}
          </span>
        </div>
      </div>
    </div>
  );
}
