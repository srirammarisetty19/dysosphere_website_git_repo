"use client";

// ============================================================================
// Element 2 — RouterPlus rp-built-inspired 4-Tab Interactive Canvas Stage.
// Replaces redundant static value/use-case cards + duplicate demo tabs with
// one tactile visual stage showing all 4 core capabilities live at 60fps.
// ============================================================================

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CalendarClock, FileSearch, Lock, MessageCircle, ShieldCheck } from "lucide-react";

type TabDef = {
  id: "docs" | "whatsapp" | "agents" | "vault";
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
    id: "docs",
    Icon: FileSearch,
    title: "Cited document search",
    tag: "1.8s · Exact page cited",
    badge: "SEMANTIC INDEX · INTERNET OFF",
    flowIn: "“Flag uncapped liability in 2025 contracts”",
    flowOut: "Vendor-v3.pdf (p. 11) · Annual-MSA.pdf (p. 6)",
    readoutMeta: "4,200 local PDFs · 0 bytes to cloud",
  },
  {
    id: "whatsapp",
    Icon: MessageCircle,
    title: "24×7 WhatsApp agents",
    tag: "11s reply · Eng & Hinglish",
    badge: "WHATSAPP AGENT · 24×7",
    flowIn: "9:42 PM: “Kal subah slot hai? Fees?”",
    flowOut: "“10:15 AM & 11 AM open (₹800). Reply 1 to book.”",
    readoutMeta: "Instant booking · Patient records stay local",
  },
  {
    id: "agents",
    Icon: CalendarClock,
    title: "Scheduled autonomous agents",
    tag: "8 AM briefings · ₹0 tokens",
    badge: "CRON & BROWSER AGENTS · ₹0 TOKENS",
    flowIn: "8:00 AM daily trigger",
    flowOut: "3 overdue invoices (₹4.2L) · 3 vendor quotes saved",
    readoutMeta: "Runs overnight on your office network",
  },
  {
    id: "vault",
    Icon: ShieldCheck,
    title: "Sealed vault & open models",
    tag: "AES-256 · Air-gap ready",
    badge: "ZERO TELEMETRY · DPDP READY",
    flowIn: "Per-department access rules",
    flowOut: "Gemma · Llama · Qwen · Mistral on Linux",
    readoutMeta: "Zero cloud lock-in · Immutable snapshots",
  },
];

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
    const id = window.setInterval(() => setActive((i) => (i + 1) % TABS.length), 7500);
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
    let h = 320;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let visible = true;
    let rafId = 0;
    const start = performance.now();
    let pointer = { x: -999, y: -999 };

    const resize = () => {
      const host = canvas.parentElement ?? canvas;
      const r = host.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) return;
      w = Math.max(200, Math.round(r.width));
      h = Math.max(240, Math.round(r.height));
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

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onLeave = () => {
      pointer = { x: -999, y: -999 };
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    const rr = (x: number, y: number, bw: number, bh: number, rad: number) => {
      ctx.beginPath();
      ctx.moveTo(x + rad, y);
      ctx.arcTo(x + bw, y, x + bw, y + bh, rad);
      ctx.arcTo(x + bw, y + bh, x, y + bh, rad);
      ctx.arcTo(x, y + bh, x, y, rad);
      ctx.arcTo(x, y, x + bw, y, rad);
      ctx.closePath();
    };

    const drawDocs = (t: number) => {
      const cols = w < 460 ? 3 : 6;
      const rows = 3;
      const gap = w < 380 ? 8 : 10;
      const padX = w < 460 ? 12 : 24;
      const padY = 20;
      const cellW = (w - padX * 2 - gap * (cols - 1)) / cols;
      const cellH = (h - padY * 2 - gap * (rows - 1)) / rows;
      const hits = new Set([2, cols + 1, Math.min(cols * rows - 1, cols + 4)]);
      const labels = [
        "MSA-2025.pdf",
        "GST-Q4.xlsx",
        "Vendor-v3.pdf",
        "HR-Leave.pdf",
        "Call-14.wav",
        "Invoice-89.pdf",
        "Audit.pdf",
        "Annual-MSA.pdf",
        "SOP-Ops.pdf",
        "Lease-BLR.pdf",
        "Clause-11.pdf",
        "Site-04.jpg",
        "Payroll.xlsx",
        "NDA-12.pdf",
        "Quote-B.pdf",
        "Tax-FY26.pdf",
        "Policy.pdf",
        "Brief.md",
      ];

      // Sweeping semantic scan line
      const scanX = padX + ((t * 140) % (w - padX * 2));
      const beam = ctx.createLinearGradient(scanX - 50, 0, scanX + 12, 0);
      beam.addColorStop(0, "rgba(52, 118, 252, 0)");
      beam.addColorStop(1, "rgba(98, 230, 244, 0.14)");
      ctx.fillStyle = beam;
      ctx.fillRect(scanX - 50, padY - 6, 62, h - padY * 2 + 12);

      let i = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = padX + c * (cellW + gap);
          const y = padY + r * (cellH + gap);
          const isHit = hits.has(i);
          const hovered = pointer.x >= x && pointer.x <= x + cellW && pointer.y >= y && pointer.y <= y + cellH;
          rr(x, y, cellW, cellH, 8);
          ctx.fillStyle = isHit
            ? "rgba(52, 118, 252, 0.16)"
            : hovered
              ? "rgba(255, 255, 255, 0.06)"
              : "rgba(255, 255, 255, 0.025)";
          ctx.fill();
          ctx.strokeStyle = isHit
            ? "rgba(98, 230, 244, 0.65)"
            : hovered
              ? "rgba(92, 147, 255, 0.45)"
              : "rgba(255, 255, 255, 0.08)";
          ctx.lineWidth = isHit ? 1.3 : 1;
          ctx.stroke();

          // Clip text cleanly inside each file card
          ctx.save();
          ctx.beginPath();
          ctx.rect(x + 6, y + 4, Math.max(10, cellW - 12), cellH - 8);
          ctx.clip();

          ctx.font = `500 ${cellW < 96 ? 8.5 : 9.5}px "JetBrains Mono", monospace`;
          ctx.fillStyle = isHit ? "#e0f7ff" : "#8b95a7";
          ctx.textAlign = "left";
          ctx.textBaseline = "top";
          ctx.fillText(labels[i % labels.length], x + 8, y + 10);

          for (let line = 0; line < 2; line++) {
            ctx.fillStyle = isHit ? "rgba(98, 230, 244, 0.45)" : "rgba(148, 163, 184, 0.18)";
            ctx.fillRect(x + 8, y + 29 + line * 9, cellW * (line === 0 ? 0.65 : 0.45), 3);
          }

          if (isHit) {
            ctx.font = '600 8.5px "JetBrains Mono", monospace';
            ctx.fillStyle = "#3ddc84";
            ctx.fillText(i === 2 ? "CITED · p.11" : "CITED · p.6", x + 8, y + cellH - 16);
          }
          ctx.restore();
          i++;
        }
      }
    };

    const drawWhatsapp = (t: number) => {
      if (w < 440) {
        // Vertical 3-step stacked flow for phones
        const cx = w / 2;
        const bw = Math.min(w - 32, 236);
        const bh = 54;
        const stages = [
          { y: 46, title: "9:42 PM", sub: "Customer WhatsApp", color: "#94a3b8" },
          { y: h / 2, title: "SphereX Local", sub: "Hinglish + Slot Lookup", color: "#5c93ff" },
          { y: h - 46, title: "11s Reply", sub: "Booked + Local CRM", color: "#3ddc84" },
        ];

        ctx.beginPath();
        ctx.moveTo(cx, stages[0].y);
        ctx.lineTo(cx, stages[2].y);
        ctx.strokeStyle = "rgba(92, 147, 255, 0.3)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        for (let k = 0; k < 3; k++) {
          const p = (t * 0.45 + k * 0.33) % 1;
          const py = stages[0].y + (stages[2].y - stages[0].y) * p;
          ctx.beginPath();
          ctx.arc(cx, py, 3.8, 0, Math.PI * 2);
          ctx.fillStyle = p < 0.5 ? "#62e6f4" : "#3ddc84";
          ctx.fill();
          ctx.beginPath();
          ctx.arc(cx, py, 9, 0, Math.PI * 2);
          ctx.fillStyle = p < 0.5 ? "rgba(98, 230, 244, 0.16)" : "rgba(61, 220, 132, 0.16)";
          ctx.fill();
        }

        for (let r = 1; r <= 3; r++) {
          const rad = 26 + ((t * 24 + r * 22) % 62);
          const alpha = Math.max(0, 1 - (rad - 26) / 62) * 0.24;
          ctx.beginPath();
          ctx.arc(cx, stages[1].y, rad, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(52, 118, 252, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        stages.forEach((s, idx) => {
          rr(cx - bw / 2, s.y - bh / 2, bw, bh, 12);
          ctx.fillStyle = idx === 1 ? "rgba(22, 34, 62, 0.96)" : "#10141e";
          ctx.fill();
          ctx.strokeStyle = idx === 1 ? "rgba(92, 147, 255, 0.65)" : "rgba(255, 255, 255, 0.14)";
          ctx.lineWidth = 1.2;
          ctx.stroke();

          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.font = '600 12px Inter, system-ui, sans-serif';
          ctx.fillStyle = "#f8fafc";
          ctx.fillText(s.title, cx, s.y - 9);
          ctx.font = '500 9.5px "JetBrains Mono", monospace';
          ctx.fillStyle = s.color;
          ctx.fillText(s.sub, cx, s.y + 10);
        });
        return;
      }

      const cy = h / 2;
      const stages = [
        { x: w * 0.15, title: "9:42 PM", sub: "Customer WA", color: "#94a3b8" },
        { x: w * 0.5, title: "SphereX Local", sub: "Hinglish + Slots", color: "#5c93ff" },
        { x: w * 0.85, title: "11s Reply", sub: "Booked + CRM", color: "#3ddc84" },
      ];

      // Connecting track
      ctx.beginPath();
      ctx.moveTo(stages[0].x, cy);
      ctx.lineTo(stages[2].x, cy);
      ctx.strokeStyle = "rgba(92, 147, 255, 0.28)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Travelling signal pulses (forward & confirmation wave)
      for (let k = 0; k < 3; k++) {
        const p = (t * 0.45 + k * 0.33) % 1;
        const px = stages[0].x + (stages[2].x - stages[0].x) * p;
        ctx.beginPath();
        ctx.arc(px, cy, 4, 0, Math.PI * 2);
        ctx.fillStyle = p < 0.5 ? "#62e6f4" : "#3ddc84";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(px, cy, 10, 0, Math.PI * 2);
        ctx.fillStyle = p < 0.5 ? "rgba(98, 230, 244, 0.16)" : "rgba(61, 220, 132, 0.16)";
        ctx.fill();
      }

      // Subtle animated wave arcs around center
      for (let r = 1; r <= 3; r++) {
        const rad = 28 + ((t * 28 + r * 24) % 72);
        const alpha = Math.max(0, 1 - (rad - 28) / 72) * 0.25;
        ctx.beginPath();
        ctx.arc(stages[1].x, cy, rad, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(52, 118, 252, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      stages.forEach((s, idx) => {
        const bw = 126;
        const bh = 62;
        rr(s.x - bw / 2, cy - bh / 2, bw, bh, 12);
        ctx.fillStyle = idx === 1 ? "rgba(22, 34, 62, 0.96)" : "#10141e";
        ctx.fill();
        ctx.strokeStyle = idx === 1 ? "rgba(92, 147, 255, 0.65)" : "rgba(255, 255, 255, 0.14)";
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = '600 12px Inter, system-ui, sans-serif';
        ctx.fillStyle = "#f8fafc";
        ctx.fillText(s.title, s.x, cy - 9);
        ctx.font = '500 9.5px "JetBrains Mono", monospace';
        ctx.fillStyle = s.color;
        ctx.fillText(s.sub, s.x, cy + 11);
      });
    };

    const drawAgents = (t: number) => {
      const cx = w / 2;
      const cy = h / 2;
      const compact = w < 460;
      const rad = compact ? Math.min(w * 0.27, h * 0.27) : Math.min(w, h) * 0.34;

      // Concentric radar rings
      [0.45, 0.72, 1].forEach((m) => {
        ctx.beginPath();
        ctx.arc(cx, cy, rad * m, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
        ctx.setLineDash(m < 1 ? [3, 4] : []);
        ctx.lineWidth = 1;
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Rotating radar sweep
      const ang = (t * 0.65) % (Math.PI * 2);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, rad, ang - 0.55, ang);
      ctx.closePath();
      ctx.fillStyle = "rgba(52, 118, 252, 0.12)";
      ctx.fill();

      const tasks = compact
        ? [
            { a: -Math.PI * 0.75, label: "06:00 Index" },
            { a: -Math.PI * 0.25, label: "07:30 Vendors" },
            { a: Math.PI * 0.25, label: "08:00 Brief" },
            { a: Math.PI * 0.75, label: "18:00 Follow-up" },
          ]
        : [
            { a: -Math.PI * 0.78, label: "06:00 Index PDFs" },
            { a: -Math.PI * 0.22, label: "07:30 Vendor Check" },
            { a: Math.PI * 0.24, label: "08:00 Briefing" },
            { a: Math.PI * 0.76, label: "18:00 Follow-ups" },
          ];

      tasks.forEach((tk) => {
        const tx = cx + Math.cos(tk.a) * rad;
        const ty = cy + Math.sin(tk.a) * rad;
        const diff = Math.abs(((ang - tk.a + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
        const lit = diff > Math.PI - 0.7;

        ctx.beginPath();
        ctx.arc(tx, ty, lit ? 5.5 : 4, 0, Math.PI * 2);
        ctx.fillStyle = lit ? "#3ddc84" : "#5c93ff";
        ctx.fill();

        if (compact) {
          // Place labels cleanly above top nodes and below bottom nodes inside safe margins
          const isTop = Math.sin(tk.a) < 0;
          const ly = isTop ? ty - 18 : ty + 18;
          const lx = Math.max(64, Math.min(w - 64, tx));
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.font = '500 9.5px "JetBrains Mono", monospace';
          ctx.fillStyle = lit ? "#ffffff" : "#94a3b8";
          ctx.fillText(tk.label, lx, ly);
        } else {
          const lx = tx + (Math.cos(tk.a) >= 0 ? 12 : -12);
          ctx.textAlign = Math.cos(tk.a) >= 0 ? "left" : "right";
          ctx.textBaseline = "middle";
          ctx.font = '500 10.5px "JetBrains Mono", monospace';
          ctx.fillStyle = lit ? "#ffffff" : "#94a3b8";
          ctx.fillText(tk.label, lx, ty);
        }
      });

      // Center core
      ctx.beginPath();
      ctx.arc(cx, cy, 28, 0, Math.PI * 2);
      ctx.fillStyle = "#111829";
      ctx.fill();
      ctx.strokeStyle = "rgba(92, 147, 255, 0.55)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillStyle = "#e2e8f0";
      ctx.fillText("24×7", cx, cy - 4);
      ctx.font = '500 9px "JetBrains Mono", monospace';
      ctx.fillStyle = "#3ddc84";
      ctx.fillText("₹0", cx, cy + 10);
    };

    const drawVault = (t: number) => {
      // RouterPlus built-h1 inspired concentric dotted orbit + perimeter shield
      const cx = w / 2 + (pointer.x > 0 ? ((pointer.x - w / 2) / w) * 14 : 0);
      const cy = h / 2 + (pointer.y > 0 ? ((pointer.y - h / 2) / h) * 10 : 0);
      const maxR = w < 440 ? Math.min(w * 0.34, h * 0.37) : Math.min(w, h) * 0.4;

      // Dotted radial field
      for (let ring = 1; ring <= 4; ring++) {
        const r = (maxR * ring) / 4;
        const dots = ring * 14;
        for (let d = 0; d < dots; d++) {
          const a = (d / dots) * Math.PI * 2 + t * 0.08 * (ring % 2 === 0 ? 1 : -1);
          const dx = cx + Math.cos(a) * r;
          const dy = cy + Math.sin(a) * r;
          ctx.fillStyle = ring === 4 ? "rgba(61, 220, 132, 0.35)" : "rgba(92, 147, 255, 0.25)";
          ctx.fillRect(dx - 1, dy - 1, 2, 2);
        }
      }

      // Orbiting open-model & security nodes
      const nodes = [
        { label: "Gemma", r: maxR * 0.62, speed: 0.25, off: 0 },
        { label: "Llama", r: maxR * 0.62, speed: 0.25, off: Math.PI * 0.5 },
        { label: "Qwen", r: maxR * 0.62, speed: 0.25, off: Math.PI },
        { label: "Mistral", r: maxR * 0.62, speed: 0.25, off: Math.PI * 1.5 },
        { label: "AES-256", r: maxR * 0.96, speed: -0.14, off: 0.4 },
        { label: "RBAC", r: maxR * 0.96, speed: -0.14, off: 2.5 },
        { label: "DPDP", r: maxR * 0.96, speed: -0.14, off: 4.5 },
      ];

      nodes.forEach((n) => {
        const a = n.off + t * n.speed;
        const nx = cx + Math.cos(a) * n.r;
        const ny = cy + Math.sin(a) * n.r;

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(nx, ny);
        ctx.strokeStyle = "rgba(92, 147, 255, 0.14)";
        ctx.lineWidth = 1;
        ctx.stroke();

        const pw = n.label.length * 6.5 + 16;
        rr(nx - pw / 2, ny - 11, pw, 22, 6);
        ctx.fillStyle = "#0e131e";
        ctx.fill();
        ctx.strokeStyle = n.r > maxR * 0.8 ? "rgba(61, 220, 132, 0.48)" : "rgba(92, 147, 255, 0.42)";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = '600 9.5px "JetBrains Mono", monospace';
        ctx.fillStyle = n.r > maxR * 0.8 ? "#3ddc84" : "#e2e8f0";
        ctx.fillText(n.label, nx, ny + 0.5);
      });

      // Center SphereX Hub
      rr(cx - 42, cy - 20, 84, 40, 10);
      ctx.fillStyle = "#142240";
      ctx.fill();
      ctx.strokeStyle = "#5c93ff";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = "#ffffff";
      ctx.fillText("SphereX", cx, cy);
    };

    const draw = (now: number) => {
      const t = reducedMotion ? 2.5 : (now - start) / 1000;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      // Hairline dot backdrop
      for (let gx = 16; gx < w; gx += 26) {
        for (let gy = 16; gy < h; gy += 26) {
          ctx.fillStyle = "rgba(148, 163, 184, 0.06)";
          ctx.fillRect(gx, gy, 1.2, 1.2);
        }
      }

      const tab = TABS[activeRef.current].id;
      if (tab === "docs") drawDocs(t);
      else if (tab === "whatsapp") drawWhatsapp(t);
      else if (tab === "agents") drawAgents(t);
      else drawVault(t);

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
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const current = TABS[active];

  return (
    <div className="mk-built" ref={stageRef}>
      <div className="mk-built-tabs" role="tablist" aria-label="Core SphereX capabilities">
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
                <tab.Icon size={17} aria-hidden="true" />
                <strong>{tab.title}</strong>
              </div>
              <span className="mk-built-tab-tag mk-mono">{tab.tag}</span>
            </button>
          );
        })}
      </div>

      <div className="mk-built-stage" id="built-stage-panel" role="tabpanel" aria-labelledby={`built-tab-${current.id}`}>
        <div className="mk-built-bar">
          <span className="mk-mono">{current.badge}</span>
          <span className="mk-window-status mk-mono">
            <Lock size={12} /> Local
          </span>
        </div>

        <div className="mk-built-canvas-wrap">
          <canvas ref={canvasRef} className="mk-built-canvas" aria-hidden="true" />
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

