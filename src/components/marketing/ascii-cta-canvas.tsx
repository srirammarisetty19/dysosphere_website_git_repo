"use client";

// ============================================================================
// Subtle RouterPlus-style interactive ASCII hover canvas behind the CTA band.
// Responds gently to pointer movement on desktop; pauses off-screen and disables
// automatically on touch devices or prefers-reduced-motion.
// ============================================================================

import { useEffect, useRef } from "react";

const GLYPHS = " .·:-=+×*#";

export function AsciiCtaCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const host = canvas.parentElement;
    if (!host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canHover = window.matchMedia("(hover: hover)").matches;
    if (reduced || !canHover) return;

    let w = 800;
    let h = 340;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let visible = false;
    let rafId = 0;
    const pointer = { x: -999, y: -999, tx: -999, ty: -999, active: 0 };

    const resize = () => {
      const r = host.getBoundingClientRect();
      w = Math.max(200, r.width);
      h = Math.max(200, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      pointer.tx = e.clientX - r.left;
      pointer.ty = e.clientY - r.top;
      if (pointer.x < -500) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.active = 1;
      if (visible && !rafId) rafId = requestAnimationFrame(draw);
    };
    const onLeave = () => {
      pointer.active = 0;
    };

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible && !rafId) rafId = requestAnimationFrame(draw);
      },
      { threshold: 0.05 },
    );
    io.observe(host);

    let alpha = 0;
    const draw = () => {
      rafId = 0;
      if (!visible) return;
      pointer.x += (pointer.tx - pointer.x) * 0.16;
      pointer.y += (pointer.ty - pointer.y) * 0.16;
      alpha += (pointer.active - alpha) * 0.1;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      const step = 20;
      ctx.font = '500 11px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let gx = 10; gx < w; gx += step) {
        for (let gy = 10; gy < h; gy += step) {
          const dist = Math.hypot(gx - pointer.x, gy - pointer.y);
          if (dist < 170 && alpha > 0.01) {
            const strength = Math.pow(1 - dist / 170, 1.8) * alpha;
            const gi = Math.min(GLYPHS.length - 1, Math.floor(strength * GLYPHS.length));
            if (gi > 0) {
              ctx.fillStyle = `rgba(98, 230, 244, ${strength * 0.35})`;
              ctx.fillText(GLYPHS[gi], gx, gy);
            }
          }
        }
      }
      ctx.restore();

      if (alpha > 0.015 || pointer.active > 0) {
        rafId = requestAnimationFrame(draw);
      }
    };

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="mk-cta-ascii" aria-hidden="true" />;
}

