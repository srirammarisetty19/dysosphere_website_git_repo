"use client";

// ============================================================================
// Element 1 — Hero Live Data-Flow Canvas + Interactive "Unplug Internet" Toggle.
// Visually proves how SphereX connects office files, team chat, schedules and
// WhatsApp through a sealed local AI perimeter — and keeps working air-gapped.
// ============================================================================

import { useEffect, useRef, useState } from "react";
import { ShieldCheck, Unplug, Wifi, WifiOff } from "lucide-react";

const INPUT_NODES = [
  { id: "pdfs", label: "PDFs & Scans", sub: "Local LAN", local: true },
  { id: "chat", label: "Team Chat", sub: "Local LAN", local: true },
  { id: "cron", label: "Daily Schedules", sub: "Local LAN", local: true },
  { id: "wa", label: "WhatsApp", sub: "Opt-in bridge", local: false },
] as const;

const OUTPUT_NODES = [
  { id: "cited", label: "Cited Answers", sub: "1.8s · page cited", local: true },
  { id: "brief", label: "8 AM Briefings", sub: "Automated", local: true },
  { id: "reply", label: "11s Replies", sub: "24×7 agent", local: false },
] as const;

export function HeroFlowCanvas() {
  const [airGapped, setAirGapped] = useState(false);
  const airGappedRef = useRef(airGapped);

  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const redrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    airGappedRef.current = airGapped;
    redrawRef.current?.();
  }, [airGapped]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 560;
    let height = 336;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let visible = true;
    let rafId = 0;
    const startTime = performance.now();
    let pointer = { x: -999, y: -999 };

    const resize = () => {
      const host = canvas.parentElement ?? canvas;
      const rect = host.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      width = Math.max(220, Math.round(rect.width));
      height = Math.max(260, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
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
        if (visible && !rafId && !reducedMotion) {
          rafId = requestAnimationFrame(loop);
        }
      },
      { threshold: 0.05 },
    );
    io.observe(wrap);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onLeave = () => {
      pointer = { x: -999, y: -999 };
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    const drawRoundedRect = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };

    const cubicPoint = (
      p0: [number, number],
      p1: [number, number],
      p2: [number, number],
      p3: [number, number],
      t: number,
    ): [number, number] => {
      const u = 1 - t;
      const tt = t * t;
      const uu = u * u;
      return [
        uu * u * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + tt * t * p3[0],
        uu * u * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + tt * t * p3[1],
      ];
    };

    const drawVerticalMobile = (t: number, offline: boolean) => {
      const padX = 12;
      const innerW = width - padX * 2;
      const cx = width / 2;

      // Top Cloud Barrier Bar
      const cloudY = 12;
      const cloudH = 28;
      const cloudW = Math.min(innerW, 252);
      drawRoundedRect(cx - cloudW / 2, cloudY, cloudW, cloudH, 8);
      ctx.fillStyle = offline ? "rgba(61, 220, 132, 0.06)" : "rgba(255, 93, 93, 0.06)";
      ctx.fill();
      ctx.strokeStyle = offline ? "rgba(61, 220, 132, 0.38)" : "rgba(255, 93, 93, 0.34)";
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = `600 ${innerW < 280 ? 8.8 : 9.5}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.fillStyle = offline ? "#3ddc84" : "#ff8585";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(offline ? "✕ INTERNET UNPLUGGED · 0 BYTES" : "✕ EXTERNAL CLOUD AI · BLOCKED", cx, cloudY + cloudH / 2);

      // Cut shield badge between cloud bar and office flow
      const cutTop = cloudY + cloudH;
      const cutBot = 62;
      const cutMid = (cutTop + cutBot) / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cutTop + 2);
      ctx.lineTo(cx, cutBot);
      ctx.strokeStyle = offline ? "rgba(61, 220, 132, 0.35)" : "rgba(255, 93, 93, 0.35)";
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(cx, cutMid, 7.5, 0, Math.PI * 2);
      ctx.fillStyle = "#0b0e14";
      ctx.fill();
      ctx.strokeStyle = offline ? "#3ddc84" : "#ff5d5d";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.font = '700 8.5px "JetBrains Mono", monospace';
      ctx.fillStyle = offline ? "#3ddc84" : "#ff5d5d";
      ctx.fillText("✕", cx, cutMid + 0.5);

      // Tier 1: 2x2 Input Cards flowing downward to hub
      const inGapX = 8;
      const inGapY = 8;
      const inCardW = (innerW - inGapX) / 2;
      const inCardH = 38;
      const inTopY = 66;
      const perimY = 180;
      const hubTopY = 194;
      const hubH = 104;
      const hubBotY = hubTopY + hubH;
      const perimH = hubH + 24;

      const mobileInputs = [
        { label: "PDFs & Scans", sub: "Local LAN", local: true },
        { label: "Team Chat", sub: "Local LAN", local: true },
        { label: "Schedules", sub: "Local LAN", local: true },
        { label: "WhatsApp", sub: "Opt-in bridge", local: false },
      ] as const;

      mobileInputs.forEach((node, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const bx = padX + col * (inCardW + inGapX);
        const by = inTopY + row * (inCardH + inGapY);
        const paused = offline && !node.local;

        // Curve from input card down into top of SphereX Hub
        const startX = row === 0 ? (col === 0 ? bx + 16 : bx + inCardW - 16) : bx + inCardW / 2;
        const startY = by + inCardH;
        const endX = cx + (idx - 1.5) * (innerW * 0.2);
        const endY = hubTopY;
        const p0: [number, number] = [startX, startY];
        const p3: [number, number] = [endX, endY];
        const midCy = startY + (endY - startY) * 0.55;
        const p1: [number, number] = [startX, midCy];
        const p2: [number, number] = [endX, midCy];

        ctx.beginPath();
        ctx.moveTo(p0[0], p0[1]);
        ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
        ctx.strokeStyle = paused
          ? "rgba(148, 163, 184, 0.14)"
          : offline
            ? "rgba(61, 220, 132, 0.36)"
            : "rgba(92, 147, 255, 0.34)";
        ctx.lineWidth = 1.2;
        if (paused) ctx.setLineDash([3, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        if (!paused) {
          for (let k = 0; k < 2; k++) {
            const prog = (t * 0.42 + idx * 0.23 + k * 0.5) % 1;
            const [px, py] = cubicPoint(p0, p1, p2, p3, prog);
            ctx.beginPath();
            ctx.arc(px, py, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = offline ? "#3ddc84" : "#62e6f4";
            ctx.fill();
            ctx.beginPath();
            ctx.arc(px, py, 5.5, 0, Math.PI * 2);
            ctx.fillStyle = offline ? "rgba(61, 220, 132, 0.18)" : "rgba(98, 230, 244, 0.16)";
            ctx.fill();
          }
        }

        // Card box
        drawRoundedRect(bx, by, inCardW, inCardH, 9);
        ctx.fillStyle = paused ? "rgba(15, 18, 24, 0.6)" : "#111622";
        ctx.fill();
        ctx.strokeStyle = paused
          ? "rgba(255, 255, 255, 0.06)"
          : offline
            ? "rgba(61, 220, 132, 0.34)"
            : "rgba(255, 255, 255, 0.12)";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.save();
        ctx.beginPath();
        ctx.rect(bx + 6, by + 2, inCardW - 12, inCardH - 4);
        ctx.clip();
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.font = '600 10.8px Inter, system-ui, sans-serif';
        ctx.fillStyle = paused ? "#64748b" : "#f1f5f9";
        ctx.fillText(node.label, bx + 10, by + 13);
        ctx.font = '500 8.5px "JetBrains Mono", monospace';
        ctx.fillStyle = paused ? "#475569" : offline ? "#3ddc84" : "#7c8aa3";
        ctx.fillText(paused ? "Queued offline" : node.sub, bx + 10, by + 27);
        ctx.restore();
      });

      // Tier 3 Output Curves (draw behind hub & output boxes)
      const outGapX = 7;
      const outW = (innerW - outGapX * 2) / 3;
      const outH = 56;
      const outY = height - outH - 14;
      const mobileOutputs = [
        { line1: "Cited", line2: "Answers", sub: "1.8s · cited", local: true },
        { line1: "8 AM", line2: "Briefings", sub: "Automated", local: true },
        { line1: "11s", line2: "Replies", sub: "24×7 agent", local: false },
      ] as const;

      mobileOutputs.forEach((node, idx) => {
        const bx = padX + idx * (outW + outGapX);
        const paused = offline && !node.local;
        const p0: [number, number] = [cx + (idx - 1) * (innerW * 0.25), hubBotY];
        const p3: [number, number] = [bx + outW / 2, outY];
        const midCy = hubBotY + (outY - hubBotY) * 0.52;
        const p1: [number, number] = [p0[0], midCy];
        const p2: [number, number] = [p3[0], midCy];

        ctx.beginPath();
        ctx.moveTo(p0[0], p0[1]);
        ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
        ctx.strokeStyle = paused
          ? "rgba(148, 163, 184, 0.14)"
          : offline
            ? "rgba(61, 220, 132, 0.42)"
            : "rgba(52, 118, 252, 0.42)";
        ctx.lineWidth = 1.25;
        if (paused) ctx.setLineDash([3, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        if (!paused) {
          for (let k = 0; k < 2; k++) {
            const prog = (t * 0.42 + 0.35 + idx * 0.27 + k * 0.5) % 1;
            const [px, py] = cubicPoint(p0, p1, p2, p3, prog);
            ctx.beginPath();
            ctx.arc(px, py, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = offline ? "#3ddc84" : "#5c93ff";
            ctx.fill();
            ctx.beginPath();
            ctx.arc(px, py, 5.5, 0, Math.PI * 2);
            ctx.fillStyle = offline ? "rgba(61, 220, 132, 0.18)" : "rgba(52, 118, 252, 0.22)";
            ctx.fill();
          }
        }

        drawRoundedRect(bx, outY, outW, outH, 9);
        ctx.fillStyle = paused ? "rgba(15, 18, 24, 0.6)" : "#111622";
        ctx.fill();
        ctx.strokeStyle = paused
          ? "rgba(255, 255, 255, 0.06)"
          : offline
            ? "rgba(61, 220, 132, 0.36)"
            : "rgba(92, 147, 255, 0.3)";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.save();
        ctx.beginPath();
        ctx.rect(bx + 4, outY + 3, outW - 8, outH - 6);
        ctx.clip();
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `600 ${outW < 92 ? 9.8 : 10.5}px Inter, system-ui, sans-serif`;
        ctx.fillStyle = paused ? "#64748b" : "#f1f5f9";
        ctx.fillText(node.line1, bx + outW / 2, outY + 14);
        ctx.fillText(node.line2, bx + outW / 2, outY + 27);
        ctx.font = `500 ${outW < 92 ? 7.8 : 8.4}px "JetBrains Mono", monospace`;
        ctx.fillStyle = paused ? "#475569" : offline ? "#3ddc84" : "#7aa7ff";
        ctx.fillText(paused ? "Needs WA" : node.sub, bx + outW / 2, outY + 43);
        ctx.restore();
      });

      // Tier 2: Sealed Office Perimeter + Spacious SphereX Hub Card
      drawRoundedRect(padX, perimY, innerW, perimH, 16);
      ctx.fillStyle = "rgba(11, 14, 20, 0.85)";
      ctx.fill();
      ctx.strokeStyle = offline ? "rgba(61, 220, 132, 0.52)" : "rgba(92, 147, 255, 0.34)";
      ctx.lineWidth = 1;
      ctx.setLineDash([5, 5]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Perimeter top badge (clean backdrop so dashed line never overlaps text)
      const tagW = 132;
      drawRoundedRect(cx - tagW / 2, perimY - 8, tagW, 16, 4);
      ctx.fillStyle = "#0b0e14";
      ctx.fill();
      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      ctx.fillStyle = offline ? "#3ddc84" : "#7aa7ff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("YOUR OFFICE NETWORK", cx, perimY);

      const hubX = padX + 10;
      const hubW = innerW - 20;
      const grad = ctx.createLinearGradient(hubX, hubTopY, hubX + hubW, hubTopY + hubH);
      grad.addColorStop(0, offline ? "rgba(20, 48, 36, 0.94)" : "rgba(22, 34, 62, 0.95)");
      grad.addColorStop(1, "rgba(12, 15, 22, 0.98)");
      drawRoundedRect(hubX, hubTopY, hubW, hubH, 12);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = offline ? "rgba(61, 220, 132, 0.65)" : "rgba(92, 147, 255, 0.55)";
      ctx.lineWidth = 1.3;
      ctx.stroke();

      // Breathing green status dot + Title
      const pulse = 0.5 + 0.5 * Math.sin(t * 2.6);
      const titleY = hubTopY + 26;
      const dotX = cx - 64;
      ctx.beginPath();
      ctx.arc(dotX, titleY, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#3ddc84";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(dotX, titleY, 6.5 + pulse * 3.5, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(61, 220, 132, ${0.35 - pulse * 0.25})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = '700 14px Inter, system-ui, sans-serif';
      ctx.fillStyle = "#ffffff";
      ctx.fillText("SphereX Stack", cx + 6, titleY);

      ctx.font = '500 10px Inter, system-ui, sans-serif';
      ctx.fillStyle = "#a9b1bf";
      ctx.fillText("OS + Agent Harness", cx, hubTopY + 46);

      // 3 crisp side-by-side mini-pills inside Hub
      const pills = ["Gemma · Qwen", "AES-256", "₹0 Tokens"];
      const pillGap = 6;
      const pillPadX = 10;
      const pillW = (hubW - pillPadX * 2 - pillGap * 2) / 3;
      const pillY = hubTopY + 66;
      const pillH = 22;
      pills.forEach((p, idx) => {
        const px = hubX + pillPadX + idx * (pillW + pillGap);
        drawRoundedRect(px, pillY, pillW, pillH, 6);
        ctx.fillStyle = "rgba(255, 255, 255, 0.055)";
        ctx.fill();
        ctx.font = `500 ${pillW < 78 ? 7.6 : 8.5}px "JetBrains Mono", monospace`;
        ctx.fillStyle = idx === 2 ? "#3ddc84" : "#cbd5e1";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(p, px + pillW / 2, pillY + pillH / 2 + 0.5);
      });
    };

    const draw = (now: number) => {
      const t = reducedMotion ? 2.4 : (now - startTime) / 1000;
      const offline = airGappedRef.current;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Subtle blueprint dot grid
      const step = 22;
      for (let gx = 12; gx < width; gx += step) {
        for (let gy = 12; gy < height; gy += step) {
          const dx = gx - pointer.x;
          const dy = gy - pointer.y;
          const dist = Math.hypot(dx, dy);
          const boost = dist < 110 ? (1 - dist / 110) * 0.22 : 0;
          ctx.fillStyle = `rgba(148, 163, 184, ${0.08 + boost})`;
          ctx.fillRect(gx, gy, 1.3, 1.3);
        }
      }

      if (width < 480) {
        drawVerticalMobile(t, offline);
        ctx.restore();
        return;
      }

      // Horizontal 3-column layout (tablet & desktop >= 480px)
      const compact = width < 540;
      const padX = compact ? 10 : 18;
      const leftBoxW = compact ? 92 : 118;
      const rightBoxW = compact ? 92 : 122;
      const hubW = compact ? 114 : 148;
      const hubH = compact ? 132 : 148;
      const cx = width / 2;
      const cy = height * 0.59;

      // Top Cloud Barrier Bar
      const cloudY = 14;
      const cloudW = compact ? 186 : 226;
      const cloudX = cx - cloudW / 2;
      drawRoundedRect(cloudX, cloudY, cloudW, 30, 8);
      ctx.fillStyle = offline ? "rgba(61, 220, 132, 0.06)" : "rgba(255, 93, 93, 0.06)";
      ctx.fill();
      ctx.strokeStyle = offline ? "rgba(61, 220, 132, 0.35)" : "rgba(255, 93, 93, 0.32)";
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = `600 ${compact ? 10 : 10.5}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.fillStyle = offline ? "#3ddc84" : "#ff8585";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(offline ? "✕ INTERNET UNPLUGGED · 0 BYTES" : "✕ EXTERNAL CLOUD AI · BLOCKED", cx, cloudY + 15);

      // Vertical cut line from hub toward cloud
      const lineTop = cloudY + 30;
      const lineBot = cy - hubH / 2 - 14;
      ctx.beginPath();
      ctx.moveTo(cx, lineTop + 4);
      ctx.lineTo(cx, (lineTop + lineBot) / 2 - 5);
      ctx.moveTo(cx, (lineTop + lineBot) / 2 + 5);
      ctx.lineTo(cx, lineBot);
      ctx.strokeStyle = offline ? "rgba(61, 220, 132, 0.35)" : "rgba(255, 93, 93, 0.35)";
      ctx.setLineDash([3, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Shield X badge mid-line
      const midY = (lineTop + lineBot) / 2;
      ctx.beginPath();
      ctx.arc(cx, midY, 8, 0, Math.PI * 2);
      ctx.fillStyle = "#0b0e14";
      ctx.fill();
      ctx.strokeStyle = offline ? "#3ddc84" : "#ff5d5d";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.fillStyle = offline ? "#3ddc84" : "#ff5d5d";
      ctx.fillText("✕", cx, midY + 0.5);

      // Office sealed perimeter frame around hub
      const perimPad = compact ? 10 : 14;
      drawRoundedRect(
        cx - hubW / 2 - perimPad,
        cy - hubH / 2 - perimPad,
        hubW + perimPad * 2,
        hubH + perimPad * 2,
        18,
      );
      ctx.strokeStyle = offline ? "rgba(61, 220, 132, 0.52)" : "rgba(92, 147, 255, 0.32)";
      ctx.lineWidth = 1;
      ctx.setLineDash([5, 5]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Perimeter top tag
      ctx.font = `600 9px "JetBrains Mono", monospace`;
      ctx.fillStyle = offline ? "#3ddc84" : "#7aa7ff";
      ctx.textAlign = "center";
      ctx.fillText("YOUR OFFICE NETWORK", cx, cy - hubH / 2 - perimPad - 8);

      // Left Input Nodes + Curves
      const inStartY = 82;
      const inGap = (height - 104) / (INPUT_NODES.length - 1);
      const hubLeftX = cx - hubW / 2;

      INPUT_NODES.forEach((node, idx) => {
        const ny = inStartY + idx * inGap;
        const paused = offline && !node.local;
        const p0: [number, number] = [padX + leftBoxW, ny];
        const p3: [number, number] = [hubLeftX, cy - 36 + idx * 24];
        const cpDist = (p3[0] - p0[0]) * 0.55;
        const p1: [number, number] = [p0[0] + cpDist, p0[1]];
        const p2: [number, number] = [p3[0] - cpDist, p3[1]];

        // Bezier path
        ctx.beginPath();
        ctx.moveTo(p0[0], p0[1]);
        ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
        ctx.strokeStyle = paused
          ? "rgba(148, 163, 184, 0.14)"
          : offline
            ? "rgba(61, 220, 132, 0.36)"
            : "rgba(92, 147, 255, 0.34)";
        ctx.lineWidth = 1.25;
        if (paused) ctx.setLineDash([3, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Animated ASCII/light token packets
        if (!paused) {
          for (let k = 0; k < 2; k++) {
            const prog = (t * 0.42 + idx * 0.23 + k * 0.5) % 1;
            const [px, py] = cubicPoint(p0, p1, p2, p3, prog);
            ctx.beginPath();
            ctx.arc(px, py, 2.8, 0, Math.PI * 2);
            ctx.fillStyle = offline ? "#3ddc84" : "#62e6f4";
            ctx.fill();
            ctx.beginPath();
            ctx.arc(px, py, 6.5, 0, Math.PI * 2);
            ctx.fillStyle = offline ? "rgba(61, 220, 132, 0.18)" : "rgba(98, 230, 244, 0.16)";
            ctx.fill();
          }
        }

        // Input box
        const bh = 38;
        drawRoundedRect(padX, ny - bh / 2, leftBoxW, bh, 9);
        ctx.fillStyle = paused ? "rgba(15, 18, 24, 0.55)" : "#111622";
        ctx.fill();
        ctx.strokeStyle = paused
          ? "rgba(255, 255, 255, 0.06)"
          : offline
            ? "rgba(61, 220, 132, 0.32)"
            : "rgba(255, 255, 255, 0.12)";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.textAlign = "left";
        ctx.font = `600 ${compact ? 10.5 : 11.5}px Inter, system-ui, sans-serif`;
        ctx.fillStyle = paused ? "#64748b" : "#f1f5f9";
        ctx.fillText(node.label, padX + 9, ny - 5);

        ctx.font = `500 ${compact ? 8.5 : 9.2}px "JetBrains Mono", monospace`;
        ctx.fillStyle = paused ? "#475569" : offline ? "#3ddc84" : "#7c8aa3";
        ctx.fillText(paused ? "Queued offline" : node.sub, padX + 9, ny + 9);
      });

      // Right Output Nodes + Curves
      const outStartY = 104;
      const outGap = (height - 148) / (OUTPUT_NODES.length - 1);
      const hubRightX = cx + hubW / 2;
      const rightX = width - padX - rightBoxW;

      OUTPUT_NODES.forEach((node, idx) => {
        const ny = outStartY + idx * outGap;
        const paused = offline && !node.local;
        const p0: [number, number] = [hubRightX, cy - 28 + idx * 28];
        const p3: [number, number] = [rightX, ny];
        const cpDist = (p3[0] - p0[0]) * 0.55;
        const p1: [number, number] = [p0[0] + cpDist, p0[1]];
        const p2: [number, number] = [p3[0] - cpDist, p3[1]];

        ctx.beginPath();
        ctx.moveTo(p0[0], p0[1]);
        ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
        ctx.strokeStyle = paused
          ? "rgba(148, 163, 184, 0.14)"
          : offline
            ? "rgba(61, 220, 132, 0.42)"
            : "rgba(52, 118, 252, 0.42)";
        ctx.lineWidth = 1.25;
        if (paused) ctx.setLineDash([3, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        if (!paused) {
          for (let k = 0; k < 2; k++) {
            const prog = (t * 0.42 + 0.35 + idx * 0.27 + k * 0.5) % 1;
            const [px, py] = cubicPoint(p0, p1, p2, p3, prog);
            ctx.beginPath();
            ctx.arc(px, py, 2.8, 0, Math.PI * 2);
            ctx.fillStyle = offline ? "#3ddc84" : "#5c93ff";
            ctx.fill();
            ctx.beginPath();
            ctx.arc(px, py, 6.5, 0, Math.PI * 2);
            ctx.fillStyle = offline ? "rgba(61, 220, 132, 0.18)" : "rgba(52, 118, 252, 0.22)";
            ctx.fill();
          }
        }

        const bh = 42;
        drawRoundedRect(rightX, ny - bh / 2, rightBoxW, bh, 9);
        ctx.fillStyle = paused ? "rgba(15, 18, 24, 0.55)" : "#111622";
        ctx.fill();
        ctx.strokeStyle = paused
          ? "rgba(255, 255, 255, 0.06)"
          : offline
            ? "rgba(61, 220, 132, 0.36)"
            : "rgba(92, 147, 255, 0.3)";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.textAlign = "left";
        ctx.font = `600 ${compact ? 10.5 : 11.5}px Inter, system-ui, sans-serif`;
        ctx.fillStyle = paused ? "#64748b" : "#f1f5f9";
        ctx.fillText(node.label, rightX + 9, ny - 6);

        ctx.font = `500 ${compact ? 8.5 : 9.2}px "JetBrains Mono", monospace`;
        ctx.fillStyle = paused ? "#475569" : offline ? "#3ddc84" : "#7aa7ff";
        ctx.fillText(paused ? "Needs WA bridge" : node.sub, rightX + 9, ny + 9);
      });

      // Center Hub Card (SphereX OS & Agent Harness)
      const hx = cx - hubW / 2;
      const hy = cy - hubH / 2;
      const grad = ctx.createLinearGradient(hx, hy, hx + hubW, hy + hubH);
      grad.addColorStop(0, offline ? "rgba(20, 48, 36, 0.92)" : "rgba(22, 34, 62, 0.94)");
      grad.addColorStop(1, "rgba(12, 15, 22, 0.96)");
      drawRoundedRect(hx, hy, hubW, hubH, 14);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = offline ? "rgba(61, 220, 132, 0.65)" : "rgba(92, 147, 255, 0.55)";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Subtle breathing pulse ring inside hub
      const pulse = 0.5 + 0.5 * Math.sin(t * 2.6);
      ctx.beginPath();
      ctx.arc(cx, hy + 24, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = "#3ddc84";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, hy + 24, 7 + pulse * 4, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(61, 220, 132, ${0.35 - pulse * 0.25})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.font = `700 ${compact ? 13 : 15}px Inter, system-ui, sans-serif`;
      ctx.fillStyle = "#ffffff";
      ctx.fillText("SphereX Stack", cx, hy + 52);

      ctx.font = `500 ${compact ? 9.5 : 10.5}px Inter, system-ui, sans-serif`;
      ctx.fillStyle = "#a9b1bf";
      ctx.fillText("OS + Agent Harness", cx, hy + 70);

      // Internal mini-pills
      const pills = ["Gemma · Qwen", "AES-256 Vault", "₹0 Token Bills"];
      pills.forEach((p, idx) => {
        const py = hy + 90 + idx * 19;
        drawRoundedRect(hx + 12, py - 7, hubW - 24, 15, 4);
        ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
        ctx.fill();
        ctx.font = `500 9px "JetBrains Mono", monospace`;
        ctx.fillStyle = idx === 2 ? "#3ddc84" : "#cbd5e1";
        ctx.fillText(p, cx, py + 1);
      });

      ctx.restore();
    };

    redrawRef.current = () => draw(performance.now());

    const loop = (now: number) => {
      if (!visible) {
        rafId = 0;
        return;
      }
      draw(now);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(loop);
      }
    };

    draw(performance.now());
    const initRaf = requestAnimationFrame(() => {
      resize();
      draw(performance.now());
    });
    if (!reducedMotion) {
      rafId = requestAnimationFrame(loop);
    }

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

  return (
    <div className="mk-hero-flow-wrap" ref={wrapRef}>
      <div className={`mk-hero-flow${airGapped ? " mk-hero-flow-airgap" : ""}`}>
        <div className="mk-flow-topbar">
          <span className="mk-flow-status mk-mono" role="status" aria-live="polite">
            <span className="mk-pill-dot" aria-hidden="true" />
            {airGapped ? "AIR-GAPPED · 0 BYTES TO CLOUD" : "LOCAL · 0 BYTES TO CLOUD"}
          </span>

          <button
            type="button"
            className={`mk-unplug-btn mk-mono${airGapped ? " mk-unplug-active" : ""}`}
            aria-pressed={airGapped}
            onClick={() => setAirGapped((v) => !v)}
            id="hero-unplug-toggle"
          >
            {airGapped ? (
              <>
                <Wifi size={13} aria-hidden="true" /> Reconnect internet
              </>
            ) : (
              <>
                <Unplug size={13} aria-hidden="true" /> Unplug internet
              </>
            )}
          </button>
        </div>

        <div className="mk-flow-stage">
          <canvas
            ref={canvasRef}
            className="mk-flow-canvas"
            role="img"
            aria-label="Live diagram showing office PDFs, team chat, daily schedules and WhatsApp processed locally by SphereX with zero cloud AI traffic"
          />
        </div>

        <div className="mk-flow-foot">
          {airGapped ? (
            <div className="mk-flow-foot-row mk-flow-foot-ok">
              <WifiOff size={14} aria-hidden="true" />
              <span>
                <strong>Internet unplugged.</strong> Document search, encrypted vault &amp; briefings keep running
                locally.
              </span>
            </div>
          ) : (
            <div className="mk-flow-foot-row">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>
                Click <strong>Unplug internet</strong> above to see local AI keep working offline.
              </span>
            </div>
          )}
        </div>
      </div>

      <p className="mk-console-caption mk-mono">
        Runs on your servers or our office hardware · Gemma · Llama · Qwen · Mistral
      </p>
    </div>
  );
}
