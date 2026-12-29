"use client";

// ============================================================================
// Element 4 — Live "Cloud AI Cost vs DysoSphere" Rising-Curve Canvas Calculator.
// Inspired by RouterPlus's rising-tide capacity graph + summit/calc.py math
// (exact Indian ₹ lakh/crore grouping and transparent assumptions).
// ============================================================================

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, IndianRupee, ShieldCheck } from "lucide-react";
import { GET_STARTED_HREF } from "./site";

type IntensityKey = "light" | "daily" | "agents";

const INTENSITIES: Record<
  IntensityKey,
  {
    label: string;
    queriesPerDay: number;
    tokensIn: number;
    tokensOut: number;
    seatInrMonth: number;
  }
> = {
  light: {
    label: "Light chat",
    queriesPerDay: 12,
    tokensIn: 4000,
    tokensOut: 800,
    seatInrMonth: 1750,
  },
  daily: {
    label: "Docs & daily work",
    queriesPerDay: 25,
    tokensIn: 8000,
    tokensOut: 1200,
    seatInrMonth: 2000,
  },
  agents: {
    label: "24×7 Agents & WA",
    queriesPerDay: 45,
    tokensIn: 12000,
    tokensOut: 1500,
    seatInrMonth: 2250,
  },
};

const USD_IN_1M = 3;
const USD_OUT_1M = 15;
const USD_TO_INR = 85;
const WORKING_DAYS = 250;
const MONTHS = 36;

function groupIn(n: number): string {
  const s = String(Math.abs(Math.round(n)));
  if (s.length <= 3) return (n < 0 ? "-" : "") + s;
  let head = s.slice(0, -3);
  const tail = s.slice(-3);
  const parts: string[] = [];
  while (head.length > 2) {
    parts.unshift(head.slice(-2));
    head = head.slice(0, -2);
  }
  if (head) parts.unshift(head);
  return (n < 0 ? "-" : "") + [...parts, tail].join(",");
}

function formatInr(amount: number): string {
  if (amount >= 1e7) return `₹${(amount / 1e7).toFixed(1).replace(/\.0$/, "")} crore`;
  if (amount >= 1e5) return `₹${(amount / 1e5).toFixed(1).replace(/\.0$/, "")} lakh`;
  return `₹${groupIn(amount)}`;
}

function formatInrCompact(amount: number): string {
  if (amount >= 1e7) return `₹${(amount / 1e7).toFixed(1).replace(/\.0$/, "")}Cr`;
  if (amount >= 1e5) return `₹${(amount / 1e5).toFixed(1).replace(/\.0$/, "")}L`;
  if (amount >= 1e3) return `₹${Math.round(amount / 1e3)}K`;
  return `₹${Math.round(amount)}`;
}

export function RoiCalculator() {
  const [teamSize, setTeamSize] = useState(20);
  const [intensity, setIntensity] = useState<IntensityKey>("daily");
  const [hoverMonth, setHoverMonth] = useState<number | null>(null);

  const calc = useMemo(() => {
    const cfg = INTENSITIES[intensity];
    const queriesYear = teamSize * cfg.queriesPerDay * WORKING_DAYS;
    const queriesMonth = Math.round(queriesYear / 12);
    const usdPerQuery = (cfg.tokensIn * USD_IN_1M + cfg.tokensOut * USD_OUT_1M) / 1e6;
    const tokensYearInr = queriesYear * usdPerQuery * USD_TO_INR;
    const seatsYearInr = teamSize * cfg.seatInrMonth * 12;
    const monthlyCloud = (tokensYearInr + seatsYearInr) / 12;
    const series = Array.from({ length: MONTHS + 1 }, (_, m) => Math.round(monthlyCloud * m));
    return {
      queriesMonth,
      monthlyCloud: Math.round(monthlyCloud),
      yearlyCloud: Math.round(tokensYearInr + seatsYearInr),
      threeYearCloud: series[MONTHS],
      series,
      cfg,
    };
  }, [teamSize, intensity]);

  const seriesRef = useRef(calc.series);
  const redrawRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    seriesRef.current = calc.series;
    redrawRef.current?.();
  }, [calc.series]);

  const hoverRef = useRef<number | null>(hoverMonth);
  useEffect(() => {
    hoverRef.current = hoverMonth;
    redrawRef.current?.();
  }, [hoverMonth]);

  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 640;
    let h = 250;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let visible = true;
    let rafId = 0;
    const start = performance.now();

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) return;
      w = Math.max(180, Math.round(r.width));
      h = Math.max(190, Math.round(r.height));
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
    io.observe(wrap);

    const getPads = () => ({
      padL: w < 420 ? 50 : 72,
      padR: w < 420 ? 12 : 20,
      padT: 20,
      padB: 32,
    });

    const scrubFromClientX = (clientX: number) => {
      const r = canvas.getBoundingClientRect();
      const { padL, padR } = getPads();
      const x = clientX - r.left;
      const plotW = Math.max(40, w - padL - padR);
      const frac = Math.max(0, Math.min(1, (x - padL) / plotW));
      setHoverMonth(Math.round(frac * MONTHS));
    };
    const onMove = (e: PointerEvent) => scrubFromClientX(e.clientX);
    const onDown = (e: PointerEvent) => scrubFromClientX(e.clientX);
    const onLeave = () => setHoverMonth(null);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerleave", onLeave);

    const draw = (now: number) => {
      const t = reducedMotion ? 2.5 : (now - start) / 1000;
      const series = seriesRef.current;
      const { padL, padR, padT, padB } = getPads();
      const compactY = w < 420;
      const maxVal = Math.max(100000, series[MONTHS] * 1.12);
      const plotW = Math.max(40, w - padL - padR);
      const plotH = Math.max(40, h - padT - padB);
      const toX = (m: number) => padL + (m / MONTHS) * plotW;
      const toY = (v: number) => padT + plotH - (v / maxVal) * plotH;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      // Horizontal hairline grid & Y labels
      for (let g = 0; g <= 3; g++) {
        const val = (maxVal * g) / 3;
        const y = toY(val);
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(w - padR, y);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.font = `500 ${compactY ? 9 : 9.5}px "JetBrains Mono", monospace`;
        ctx.fillStyle = "#6d7586";
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";
        ctx.fillText(g === 0 ? "₹0" : compactY ? formatInrCompact(val) : formatInr(val), padL - 7, y);
      }

      // RouterPlus-inspired subtle animated dither tide under Cloud AI curve
      const cell = 6;
      for (let gx = padL; gx < w - padR; gx += cell) {
        const frac = (gx - padL) / plotW;
        const mFloat = frac * MONTHS;
        const m0 = Math.floor(mFloat);
        const m1 = Math.min(MONTHS, m0 + 1);
        const v = series[m0] + (series[m1] - series[m0]) * (mFloat - m0);
        const topY = toY(v);
        const baseY = toY(0);
        for (let gy = Math.ceil(topY / cell) * cell; gy < baseY - 2; gy += cell) {
          const depth = (gy - topY) / Math.max(1, baseY - topY);
          const shimmer = 0.08 + 0.05 * Math.sin(t * 2.1 + gx * 0.03 - gy * 0.04);
          const alpha = Math.max(0.03, (1 - depth * 0.72) * (0.28 + shimmer));
          ctx.fillStyle = `rgba(255, 108, 108, ${alpha})`;
          ctx.fillRect(gx, gy, 3.2, 3.2);
        }
      }

      // Cloud AI rising line
      ctx.beginPath();
      series.forEach((v, m) => {
        const x = toX(m);
        const y = toY(v);
        if (m === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = "#ff6b6b";
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // DysoSphere ₹0 flat line
      const yZero = toY(0);
      ctx.beginPath();
      ctx.moveTo(padL, yZero - 1);
      ctx.lineTo(w - padR, yZero - 1);
      ctx.strokeStyle = "#3ddc84";
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // X-axis year markers
      [0, 12, 24, 36].forEach((m) => {
        const x = toX(m);
        ctx.font = '500 10px "JetBrains Mono", monospace';
        ctx.fillStyle = "#8c96a8";
        ctx.textAlign = m === 0 ? "left" : m === 36 ? "right" : "center";
        ctx.textBaseline = "top";
        ctx.fillText(m === 0 ? "Now" : `Year ${m / 12}`, x, yZero + 10);
      });

      // Year milestone dots on cloud line
      [12, 24, 36].forEach((m) => {
        const x = toX(m);
        const y = toY(series[m]);
        ctx.beginPath();
        ctx.arc(x, y, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = "#ff6b6b";
        ctx.fill();
      });

      // Interactive Hover Scrub Readout (RouterPlus HEADROOM style)
      const hm = hoverRef.current;
      if (hm !== null && hm >= 0 && hm <= MONTHS) {
        const hx = toX(hm);
        const hy = toY(series[hm]);
        ctx.beginPath();
        ctx.moveTo(hx, padT);
        ctx.lineTo(hx, yZero);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
        ctx.setLineDash([3, 3]);
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.beginPath();
        ctx.arc(hx, hy, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = "#0b0e14";
        ctx.fill();
        ctx.strokeStyle = "#ff6b6b";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(hx, yZero - 1, 5, 0, Math.PI * 2);
        ctx.fillStyle = "#0b0e14";
        ctx.fill();
        ctx.strokeStyle = "#3ddc84";
        ctx.lineWidth = 2;
        ctx.stroke();
      }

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
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const inspectedMonth = hoverMonth ?? MONTHS;
  const inspectedValue = calc.series[inspectedMonth];

  return (
    <div className="mk-roi mk-card" ref={wrapRef}>
      <div className="mk-roi-head">
        <div>
          <span className="mk-eyebrow" style={{ marginBottom: 8 }}>
            <IndianRupee size={13} aria-hidden="true" /> Live cost estimator
          </span>
          <h3 className="mk-h3" style={{ fontSize: "1.45rem" }}>
            What cloud AI bills look like at your scale.
          </h3>
        </div>
        <div className="mk-roi-legend mk-mono">
          <span>
            <i className="mk-dot-red" /> Cloud AI seats + tokens
          </span>
          <span>
            <i className="mk-dot-green" /> DysoSphere token bills (₹0)
          </span>
        </div>
      </div>

      <div className="mk-roi-controls">
        <div className="mk-roi-slider-box">
          <div className="mk-roi-slider-top">
            <label htmlFor="roi-team-size">Team size</label>
            <strong className="mk-mono">{teamSize} people</strong>
          </div>
          <input
            id="roi-team-size"
            type="range"
            min={5}
            max={150}
            step={5}
            value={teamSize}
            onChange={(e) => setTeamSize(Number(e.target.value))}
            className="mk-range"
          />
          <div className="mk-roi-presets">
            {[10, 25, 50, 100].map((n) => (
              <button
                key={n}
                type="button"
                className={`mk-preset-btn mk-mono${teamSize === n ? " mk-preset-active" : ""}`}
                onClick={() => setTeamSize(n)}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="mk-roi-intensity">
          <span className="mk-roi-label">AI workload</span>
          <div className="mk-chips" role="group" aria-label="AI workload intensity">
            {(Object.keys(INTENSITIES) as IntensityKey[]).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={intensity === key}
                className={`mk-chip${intensity === key ? " mk-chip-active" : ""}`}
                onClick={() => setIntensity(key)}
              >
                {INTENSITIES[key].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mk-roi-stage">
        <div className="mk-roi-scrub mk-mono" aria-live="polite">
          <span>{inspectedMonth === MONTHS ? "36-month total" : `Month ${inspectedMonth}`}</span>
          <strong>Cloud AI: {formatInr(inspectedValue)}</strong>
          <em style={{ color: "var(--mk-green)" }}>DysoSphere tokens: ₹0</em>
        </div>

        <canvas
          ref={canvasRef}
          className="mk-roi-canvas"
          role="img"
          aria-label={`Cumulative 3-year cloud AI estimate: ${formatInr(calc.threeYearCloud)} versus ₹0 token fees on DysoSphere`}
        />
      </div>

      <div className="mk-roi-kpis">
        <div>
          <span className="mk-dim">Est. 3-year cloud AI spend</span>
          <strong className="mk-roi-val-bad">{formatInr(calc.threeYearCloud)}</strong>
          <small className="mk-mono mk-dim">~{formatInr(calc.monthlyCloud)} / month</small>
        </div>
        <div>
          <span className="mk-dim">DysoSphere AI token bills</span>
          <strong className="mk-roi-val-good">₹0</strong>
          <small className="mk-mono mk-dim">Unlimited local runs</small>
        </div>
        <div>
          <span className="mk-dim">Private queries kept in-house</span>
          <strong>{groupIn(calc.queriesMonth)} / mo</strong>
          <small className="mk-mono mk-dim">0 bytes sent to cloud</small>
        </div>
        <div className="mk-roi-cta-cell">
          <Link href={`${GET_STARTED_HREF}?plan=pilot`} className="mk-btn mk-btn-primary mk-btn-md" id="roi-start-pilot">
            Start a ₹25K pilot <ArrowRight size={15} className="mk-arrow" />
          </Link>
        </div>
      </div>

      <p className="mk-footnote" style={{ marginTop: 14, display: "flex", gap: 6, alignItems: "center" }}>
        <ShieldCheck size={14} style={{ color: "var(--mk-green)", flexShrink: 0 }} aria-hidden="true" />
        Basis: ₹{groupIn(calc.cfg.seatInrMonth)}/seat/mo + {calc.cfg.queriesPerDay} queries/user/day ($3/$15 per 1M
        tokens, ₹85/$, 250 days). Excludes SphereX plan below.
      </p>
    </div>
  );
}

