// ============================================================================
// DysoSphere / SphereX — Golden-Standard Business Card Generator (v4 Verified)
// Built in TRUE PHYSICAL PRINT POINTS (1 unit = 1 pt = 1/72 inch):
//   - Trim Size:  252 pt × 144 pt  (3.50 in × 2.00 in  |  88.9 mm × 50.8 mm)
//   - Bleed Size: 270 pt × 162 pt  (3.75 in × 2.25 in  |  95.3 mm × 57.2 mm, +9pt / 3.175mm per side)
//   - Safe Zone:  14 pt .. 238 pt (x), 14 pt .. 130 pt (y)  (>4.9 mm safe margin on all sides)
//   - Exact Print Typography Scale:
//       * Founder Name / Hero Hook: 12.5 pt – 14.5 pt Bold
//       * Role / Subtitle:          9.0 pt – 10.0 pt Semi-Bold
//       * Contact Details:          8.0 pt – 8.5 pt Medium/Semi-Bold (1 item per line, vertical axis)
//       * Secondary / Micro Floor:  7.0 pt – 7.5 pt Semi-Bold (strict >= 7.0 pt floor)
//   - QR Code:    56 pt × 56 pt (19.8 mm × 19.8 mm) low-density 41×41 MECARD
// ============================================================================

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const QRCode = require("/opt/homebrew/lib/node_modules/npm/node_modules/qrcode-terminal/vendor/QRCode");
const QRErrorCorrectLevel = require("/opt/homebrew/lib/node_modules/npm/node_modules/qrcode-terminal/vendor/QRCode/QRErrorCorrectLevel");

const OUT_DIR = path.resolve(import.meta.dirname);
const SVG_DIR = path.join(OUT_DIR, "svg");
const BLEED_SVG_DIR = path.join(OUT_DIR, "svg_bleed");

fs.mkdirSync(SVG_DIR, { recursive: true });
fs.mkdirSync(BLEED_SVG_DIR, { recursive: true });

// Exact DS.svg path data from /public/DS.svg (viewBox 0 0 164 96)
const DS_LOGO_PATH =
  "M33 94.3636H-2.86102e-06V1.27274H33.2727C42.6364 1.27274 50.697 3.13637 57.4545 6.86365C64.2121 10.5606 69.4091 15.8788 73.0455 22.8182C76.7121 29.7576 78.5455 38.0606 78.5455 47.7273C78.5455 57.4243 76.7121 65.7576 73.0455 72.7273C69.4091 79.697 64.1818 85.0455 57.3636 88.7727C50.5758 92.5 42.4545 94.3636 33 94.3636ZM19.6818 77.5H32.1818C38 77.5 42.8939 76.4697 46.8636 74.4091C50.8636 72.3182 53.8636 69.0909 55.8636 64.7273C57.8939 60.3333 58.9091 54.6667 58.9091 47.7273C58.9091 40.8485 57.8939 35.2273 55.8636 30.8636C53.8636 26.5 50.8788 23.2879 46.9091 21.2273C42.9394 19.1667 38.0455 18.1364 32.2273 18.1364H19.6818V77.5ZM143.625 28.0455C143.261 24.3788 141.701 21.5303 138.943 19.5C136.186 17.4697 132.443 16.4546 127.716 16.4546C124.504 16.4546 121.792 16.9091 119.58 17.8182C117.367 18.697 115.67 19.9243 114.489 21.5C113.337 23.0758 112.761 24.8636 112.761 26.8636C112.701 28.5303 113.049 29.9849 113.807 31.2273C114.595 32.4697 115.67 33.5455 117.034 34.4546C118.398 35.3333 119.973 36.1061 121.761 36.7727C123.549 37.4091 125.458 37.9546 127.489 38.4091L135.852 40.4091C139.913 41.3182 143.64 42.5303 147.034 44.0455C150.428 45.5606 153.367 47.4243 155.852 49.6364C158.337 51.8485 160.261 54.4546 161.625 57.4546C163.019 60.4546 163.731 63.8939 163.761 67.7727C163.731 73.4697 162.277 78.4091 159.398 82.5909C156.549 86.7424 152.428 89.9697 147.034 92.2727C141.67 94.5455 135.201 95.6818 127.625 95.6818C120.11 95.6818 113.564 94.5303 107.989 92.2273C102.443 89.9243 98.1098 86.5152 94.9886 82C91.8977 77.4546 90.2765 71.8333 90.125 65.1364H109.17C109.383 68.2576 110.277 70.8636 111.852 72.9546C113.458 75.0152 115.595 76.5758 118.261 77.6364C120.958 78.6667 124.004 79.1818 127.398 79.1818C130.731 79.1818 133.625 78.697 136.08 77.7273C138.564 76.7576 140.489 75.4091 141.852 73.6818C143.216 71.9546 143.898 69.9697 143.898 67.7273C143.898 65.6364 143.277 63.8788 142.034 62.4546C140.822 61.0303 139.034 59.8182 136.67 58.8182C134.337 57.8182 131.473 56.9091 128.08 56.0909L117.943 53.5455C110.095 51.6364 103.898 48.6515 99.3523 44.5909C94.8068 40.5303 92.5492 35.0606 92.5795 28.1818C92.5492 22.5455 94.0492 17.6212 97.0795 13.4091C100.14 9.19698 104.337 5.9091 109.67 3.54546C115.004 1.18183 121.064 7.62939e-06 127.852 7.62939e-06C134.761 7.62939e-06 140.792 1.18183 145.943 3.54546C151.125 5.9091 155.155 9.19698 158.034 13.4091C160.913 17.6212 162.398 22.5 162.489 28.0455H143.625Z";

export const COMPANY = {
  name: "DysoSphere",
  product: "SphereX",
  phoneRaw: "+919866646713",
  phoneDisplay: "+91 98666 46713",
  email: "contact@dysosphere.ai",
  website: "dysosphere.ai",
  url: "https://dysosphere.ai",
};

export const PROFILES = [
  {
    id: "sriram",
    name: "Sriram Marisetty",
    lastName: "Marisetty",
    firstName: "Sriram",
    initials: "SM",
    role: "Co-Founder",
    phoneRaw: "+919491797226",
    phoneDisplay: "+91 94917 97226",
    companyPhoneDisplay: "+91 98666 46713",
    email: "sriram.marisetty@dysosphere.ai",
    companyEmail: "contact@dysosphere.ai",
    website: "dysosphere.ai",
  },
  {
    id: "akash",
    name: "Akash Pahariya",
    lastName: "Pahariya",
    firstName: "Akash",
    initials: "AP",
    role: "Co-Founder",
    phoneRaw: "+919425112482",
    phoneDisplay: "+91 94251 12482",
    companyPhoneDisplay: "+91 98666 46713",
    email: "akash.pahariya@dysosphere.ai",
    companyEmail: "contact@dysosphere.ai",
    website: "dysosphere.ai",
  },
  {
    id: "mayank",
    name: "Mayank Sensharma",
    lastName: "Sensharma",
    firstName: "Mayank",
    initials: "MS",
    role: "Co-Founder",
    phoneRaw: "+919875557630",
    phoneDisplay: "+91 98755 57630",
    companyPhoneDisplay: "+91 98666 46713",
    email: "mayank.sensharma@dysosphere.ai",
    companyEmail: "contact@dysosphere.ai",
    website: "dysosphere.ai",
  },
  {
    id: "company",
    name: "DysoSphere",
    lastName: "DysoSphere",
    firstName: "SphereX",
    initials: "DS",
    role: "Private AI &amp; Smart NAS",
    phoneRaw: "+919866646713",
    phoneDisplay: "+91 98666 46713",
    companyPhoneDisplay: "+91 98666 46713",
    email: "contact@dysosphere.ai",
    companyEmail: "contact@dysosphere.ai",
    website: "dysosphere.ai",
    isCompany: true,
  },
];

// Low-density 41x41 MECARD contact string -> 40% fewer dots than full vCard,
// instant native offline Contact Save on both iPhone (iOS Camera) & Android!
function buildQrPayload(p) {
  // One phone per contact (matches the printed card; no unlabeled second number in the saved contact).
  const tels = `TEL:${p.phoneRaw};`;
  return `MECARD:N:${p.lastName},${p.firstName};ORG:DysoSphere;${tels}EMAIL:${p.email};URL:dysosphere.ai;;`;
}

function buildQrSvgGroup(dataStr, x, y, boxSizePt, darkColor = "#07080b", bgColor = "#ffffff", radiusPt = 4.5) {
  const qr = new QRCode(-1, QRErrorCorrectLevel.M);
  qr.addData(dataStr);
  qr.make();
  const count = qr.getModuleCount();
  const quiet = 4; // ISO 18004 quiet zone = 4 modules
  const totalModules = count + quiet * 2;
  const scale = boxSizePt / totalModules;

  let pathD = "";
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (qr.isDark(r, c)) {
        const mx = (c + quiet) * scale;
        const my = (r + quiet) * scale;
        const s = scale + 0.03;
        pathD += `M${mx.toFixed(2)},${my.toFixed(2)}h${s.toFixed(2)}v${s.toFixed(2)}h-${s.toFixed(2)}z`;
      }
    }
  }

  return `
    <g transform="translate(${x}, ${y})">
      <rect x="0" y="0" width="${boxSizePt}" height="${boxSizePt}" rx="${radiusPt}" fill="${bgColor}" />
      <path d="${pathD}" fill="${darkColor}" shape-rendering="crispEdges" />
    </g>
  `;
}

const FONT = `'Helvetica Neue', Arial, sans-serif`;

// ============================================================================
// VERSION 1 — FINAL: "THE PURE MONOLITH"
// Every value below is tied to a print/business-card research rule (see
// brand/business-cards/FINAL_SPEC.md for the full rationale table).
//
//   Card size      3.50 x 2.00 in = 252 x 144 pt (US / India standard, fits all holders)
//   Bleed          0.125 in = 9 pt each side; safe margin 20 pt (~7 mm) for breathing room
//   Background     Rich black #0B0D12 -> print as C60 M40 Y40 K100 (240% TAC)
//   Typeface       Helvetica Neue (neutral grotesque sans, open counters, survives
//                  reverse-out printing). No Light/Thin weights (they break up on dark stock).
//   Type scale     Front: Brand 18 | Tagline 8.5 | Proof 7.5
//                  Back:  Name 15 Bold | Role 10 | Contacts 9 | QR caption 7 (floor)
//                  8 pt is only the *floor*; 9-10 pt is recommended for contact details
//                  (older readers, dim halls, white-on-black looks optically smaller).
//                  10 pt does not fit 5 lines + a 19 mm QR, so 9 pt is the research compromise.
//   Colours        All text >= 4.5:1 contrast on #0B0D12 (WCAG AA); contacts >= 9:1
//   Grouping       Personal (email, mobile) and company (email, office, web) are separated
//                  by a larger gap (Gestalt proximity) instead of field labels.
// ============================================================================

const V1 = {
  bg: "#0B0D12", // rich black (C60 M40 Y40 K100)
  white: "#F5F7FA", // paper-white knockout, softened 2% to avoid harsh glare
  blue: "#4C8DFF", // brand blue lifted so it does not go muddy on black (6.1:1)
  cyan: "#5EE7F5", // arc highlight
  personal: "#C9D0DA", // primary contacts (founder's own), 12.4:1
  contact: "#AEB6C2", // company contacts, 9.5:1
  muted: "#8A93A1", // tagline / proof / caption, 6.3:1
};

function describeArc(cx, cy, r, startDeg, endDeg) {
  const toXY = (deg) => {
    const rad = (deg * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  };
  const [x1, y1] = toXY(startDeg);
  const [x2, y2] = toXY(endDeg);
  let sweep = endDeg - startDeg;
  if (sweep < 0) sweep += 360;
  const large = sweep > 180 ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

function renderV1Front() {
  // Open-bottom "eclipse" arc (echoes the SphereX appliance light ring).
  // 140deg (lower-left) clockwise over the top to 40deg (lower-right) = 260deg sweep,
  // leaving a clean opening for the wordmark.
  const cx = 126;
  const cy = 54;
  const r = 32;
  const arc = describeArc(cx, cy, r, 140, 40);

  return `
    <defs>
      <radialGradient id="v1-ambient" cx="50%" cy="38%" r="45%">
        <stop offset="0%" stop-color="#2563EB" stop-opacity="0.20" />
        <stop offset="60%" stop-color="#0EA5E9" stop-opacity="0.05" />
        <stop offset="100%" stop-color="${V1.bg}" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="v1-arc" x1="0%" y1="90%" x2="100%" y2="10%">
        <stop offset="0%" stop-color="#2563EB" />
        <stop offset="55%" stop-color="#38BDF8" />
        <stop offset="100%" stop-color="${V1.cyan}" />
      </linearGradient>
      <linearGradient id="v1-ds" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#3B82F6" />
        <stop offset="100%" stop-color="#2563EB" />
      </linearGradient>
    </defs>

    <!-- Full-bleed rich black -->
    <rect x="-14" y="-14" width="280" height="172" fill="${V1.bg}" />
    <rect x="0" y="0" width="252" height="144" fill="url(#v1-ambient)" />

    <!-- Glow built from stacked strokes (prints reliably; no raster blur filters) -->
    <path d="${arc}" fill="none" stroke="url(#v1-arc)" stroke-width="8" stroke-linecap="round" stroke-opacity="0.07" />
    <path d="${arc}" fill="none" stroke="url(#v1-arc)" stroke-width="4.6" stroke-linecap="round" stroke-opacity="0.14" />
    <path d="${arc}" fill="none" stroke="url(#v1-arc)" stroke-width="2.4" stroke-linecap="round" stroke-opacity="0.32" />
    <!-- Core arc 1.3 pt (>= 0.5 pt minimum printable line; Spot UV target) -->
    <path d="${arc}" fill="none" stroke="url(#v1-arc)" stroke-width="1.3" stroke-linecap="round" />

    <!-- DS monogram, optically centred in the arc (Spot UV target) -->
    <g transform="translate(${cx - 16.5}, ${cy - 13}) scale(0.205)">
      <path d="${DS_LOGO_PATH}" fill="url(#v1-ds)" />
    </g>

    <!-- 1. Brand: 18 pt Regular, sits in the arc opening -->
    <text x="${cx}" y="92" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="400" fill="${V1.white}" letter-spacing="-0.2">SphereX</text>

    <!-- 2. Positioning line: 8.5 pt (largest size that keeps 20 pt side margins) -->
    <text x="${cx}" y="108" text-anchor="middle" font-family="${FONT}" font-size="8.5" font-weight="400" fill="${V1.personal}">Private AI that knows your data — and works for you.</text>

    <!-- 3. Proof line: strongest differentiator first (24/7 agents), 7.5 pt, brand blue -->
    <text x="${cx}" y="123" text-anchor="middle" font-family="${FONT}" font-size="7.5" font-weight="400" fill="${V1.blue}">24/7 AI agents  ·  No cloud  ·  No token fees</text>
  `;
}

function renderV1Back(p) {
  const qrPayload = buildQrPayload(p);
  // QR 52 pt = 18.3 mm (>= 18 mm reliable phone-scan size at 20–30 cm), white tile.
  const qrX = 174;
  const qrY = 50; // caption baseline (y=113) aligns with the last contact line
  const qrSize = 52;
  const qrSvg = buildQrSvgGroup(qrPayload, qrX, qrY, qrSize, V1.bg, "#FFFFFF", 4.5);
  const roleLine = p.isCompany ? p.role : `${p.role}  ·  DysoSphere`;

  // Contacts: 9 pt, 12 pt leading (1.33x).
  // Founders: personal group (email, mobile), 17 pt gap, company group (email, web).
  // Only ONE phone number is printed per card (avoids "which number do I call?").
  const contacts = p.isCompany
    ? `
      <text x="20" y="77" fill="${V1.personal}">${p.email}</text>
      <text x="20" y="89" fill="${V1.personal}">${p.phoneDisplay}</text>
      <text x="20" y="101" fill="${V1.contact}">${p.website}</text>`
    : `
      <text x="20" y="72" fill="${V1.personal}">${p.email}</text>
      <text x="20" y="84" fill="${V1.personal}">${p.phoneDisplay}</text>
      <text x="20" y="101" fill="${V1.contact}">${p.companyEmail}</text>
      <text x="20" y="113" fill="${V1.contact}">${p.website}</text>`;

  return `
    <!-- Full-bleed rich black -->
    <rect x="-14" y="-14" width="280" height="172" fill="${V1.bg}" />

    <!-- 1. Name — the hero (15 pt Bold) -->
    <text x="20" y="40" font-family="${FONT}" font-size="15" font-weight="700" fill="${V1.white}" letter-spacing="-0.2">${p.name}</text>

    <!-- 2. Role · Company (10 pt Regular, brand blue) -->
    <text x="20" y="54" font-family="${FONT}" font-size="10" font-weight="400" fill="${V1.blue}">${roleLine}</text>

    <!-- 3. Contacts — no labels; grouping by proximity tells personal vs company apart -->
    <g font-family="${FONT}" font-size="9" font-weight="400">${contacts}
    </g>

    <!-- 4. QR + call-to-action caption -->
    ${qrSvg}
    <text x="${qrX + qrSize / 2}" y="${qrY + qrSize + 11}" text-anchor="middle" font-family="${FONT}" font-size="7" font-weight="400" fill="${V1.muted}">Scan to save contact</text>
  `;
}

// ============================================================================
// VERSION 2: "THE CATEGORY-CREATOR THESIS" (Investor & Enterprise Authority)
// Golden Standard Audit:
//   - Left-aligned Z/F eye-tracking flow
//   - 12.8pt Bold Category Thesis + 8.4pt Architectural Differentiator
//   - Back includes a 1-line Category Reminder + 8.2pt Vertically Stacked Contacts
// ============================================================================

function renderV2Front() {
  return `
    <defs>
      <radialGradient id="v2-glow" cx="85%" cy="22%" r="60%">
        <stop offset="0%" stop-color="#3476fc" stop-opacity="0.25" />
        <stop offset="100%" stop-color="#07080b" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="v2-grad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#62e6f4" />
        <stop offset="100%" stop-color="#5c93ff" />
      </linearGradient>
    </defs>

    <!-- Full-Bleed Obsidian Background -->
    <rect x="-14" y="-14" width="280" height="172" fill="#07080b" />
    <rect x="0" y="0" width="252" height="144" fill="url(#v2-glow)" />

    <!-- Top Row: Brand Lockup (Left) + Category Pill (Right) -->
    <g transform="translate(18, 17)">
      <g transform="scale(0.10)">
        <path d="${DS_LOGO_PATH}" fill="#62e6f4" />
      </g>
      <text x="21" y="7.8" font-family="${FONT}" font-size="9.5" font-weight="700" fill="#f3f5f8">
        SphereX  <tspan font-size="7.5" font-weight="500" fill="#94a3b8">by DysoSphere</tspan>
      </text>
    </g>

    <rect x="139" y="15.5" width="95" height="13.5" rx="6.75" fill="#10192d" stroke="#3476fc" stroke-opacity="0.45" stroke-width="0.5" />
    <circle cx="146.5" cy="22.2" r="1.6" fill="#3ddc84" />
    <text x="151.5" y="24.6" font-family="${FONT}" font-size="7.0" font-weight="700" fill="#93c5fd">
      SOVEREIGN AI + NAS
    </text>

    <!-- Tier 1: High-Confidence Category Thesis (12.8 pt Bold — fits within 18..234 safe zone) -->
    <text x="18" y="53" font-family="${FONT}" font-size="12.8" font-weight="700" fill="#f3f5f8" letter-spacing="-0.2">
      Private AI that knows your data —
    </text>
    <text x="18" y="68.5" font-family="${FONT}" font-size="12.8" font-weight="700" fill="url(#v2-grad)" letter-spacing="-0.2">
      and works only for you.
    </text>

    <!-- Tier 2: Clear Architectural Differentiator (8.2 pt Medium — fits within 18..234 safe zone) -->
    <text x="18" y="86.5" font-family="${FONT}" font-size="8.2" font-weight="500" fill="#cbd5e1">
      On-premise AI server &amp; petabyte NAS in one box.
    </text>
    <text x="18" y="98" font-family="${FONT}" font-size="8.2" font-weight="500" fill="#94a3b8">
      Cited answers, 24×7 AI agents, zero cloud exposure.
    </text>

    <!-- Tier 3: Bottom Institutional Proof Strip (7.0 pt left, 8.0 pt right — generous 28pt gap) -->
    <line x1="18" y1="111.5" x2="234" y2="111.5" stroke="#ffffff" stroke-opacity="0.12" stroke-width="0.5" />
    <text x="18" y="124.5" font-family="${FONT}" font-size="7.0" font-weight="700" fill="#62e6f4">
      NO CLOUD  ·  NO TOKEN FEES  ·  HIPAA-READY
    </text>
    <text x="234" y="124.5" text-anchor="end" font-family="${FONT}" font-size="8.0" font-weight="700" fill="#f3f5f8">
      dysosphere.ai
    </text>
  `;
}

function renderV2Back(p) {
  const qrPayload = buildQrPayload(p);
  const qrSvg = buildQrSvgGroup(qrPayload, 178, 19, 56, "#07080b", "#ffffff", 4.2);

  return `
    <!-- Full-Bleed Obsidian Background -->
    <rect x="-14" y="-14" width="280" height="172" fill="#07080b" />

    <!-- Top Subtle Accent Bar (x: 18 .. 160) -->
    <rect x="18" y="16" width="142" height="1.4" rx="0.7" fill="#3476fc" />

    <!-- Tier 1: Founder Name & Role (13.5 pt Bold + 9.2 pt Semi-Bold) -->
    <text x="18" y="34.5" font-family="${FONT}" font-size="13.5" font-weight="700" fill="#f3f5f8" letter-spacing="-0.2">
      ${p.name}
    </text>
    <text x="18" y="46" font-family="${FONT}" font-size="9.2" font-weight="600" fill="#5c93ff">
      ${p.role}  ·  <tspan fill="#f3f5f8">DysoSphere</tspan>
    </text>

    <!-- Concise 1-Line Category Anchor (7.2 pt — fits cleanly inside left column x: 18..162) -->
    <text x="18" y="57" font-family="${FONT}" font-size="7.2" font-weight="500" fill="#94a3b8">
      SphereX  ·  On-Premise AI Server &amp; Smart NAS
    </text>

    <line x1="18" y1="62.5" x2="160" y2="62.5" stroke="#ffffff" stroke-opacity="0.12" stroke-width="0.5" />

    <!-- Tier 3: Vertically Stacked Contacts in True 8.0 pt Scale (single-letter executive labels) -->
    <g transform="translate(18, 73.5)" font-family="${FONT}" font-size="8.0" fill="#f3f5f8">
      <text x="0" y="0" font-weight="700" fill="#62e6f4">${p.isCompany ? "O" : "M"}</text>
      <text x="12" y="0" font-weight="600">${p.phoneDisplay}</text>

      ${
        !p.isCompany
          ? `
      <text x="0" y="11.5" font-weight="700" fill="#93c5fd">O</text>
      <text x="12" y="11.5" font-weight="500" fill="#cbd5e1">${p.companyPhoneDisplay}</text>

      <text x="0" y="23" font-weight="700" fill="#62e6f4">E</text>
      <text x="12" y="23" font-weight="500">${p.email}</text>

      <text x="0" y="34.5" font-weight="700" fill="#93c5fd">W</text>
      <text x="12" y="34.5" font-weight="700" fill="#62e6f4">${p.website}</text>
      <text x="68" y="34.5" font-size="7.5" font-weight="500" fill="#94a3b8">·  ${p.companyEmail}</text>
      `
          : `
      <text x="0" y="12" font-weight="700" fill="#93c5fd">E</text>
      <text x="12" y="12" font-weight="500">${p.email}</text>

      <text x="0" y="24" font-weight="700" fill="#62e6f4">W</text>
      <text x="12" y="24" font-weight="700" fill="#62e6f4">${p.website}</text>
      `
      }
    </g>

    <!-- Bottom Proof Line (7.2 pt) -->
    <text x="18" y="125.5" font-family="${FONT}" font-size="7.2" font-weight="600" fill="#64748b">
      Private AI  ·  Local LLMs  ·  Petabyte NAS  ·  Zero Cloud
    </text>

    <!-- Right Column: 56 pt (19.8 mm) White QR Tile (y: 19..75, captions finish at y=95) -->
    <rect x="176.5" y="17.5" width="59" height="59" rx="5" fill="none" stroke="#3476fc" stroke-width="0.5" stroke-opacity="0.6" />
    ${qrSvg}
    <text x="206" y="86.5" text-anchor="middle" font-family="${FONT}" font-size="7.2" font-weight="700" fill="#f3f5f8" letter-spacing="0.2">
      SCAN CONTACT
    </text>
    <text x="206" y="95" text-anchor="middle" font-family="${FONT}" font-size="7.0" font-weight="500" fill="#94a3b8">
      Instant Contact Save
    </text>
  `;
}

// ============================================================================
// VERSION 3: "THE ARCHITECTURAL SPLIT & EXECUTIVE NOTE" (62/38 Dual-Tone)
// Golden Standard Audit:
//   - Left 62% (0..156pt) Obsidian | Right 38% (156..252pt) Sapphire/White
//   - All left-column text strictly inside x: 18..148pt (zero divider crossing!)
//   - All right-column text strictly inside x: 164..238pt
// ============================================================================

function renderV3Front() {
  return `
    <defs>
      <linearGradient id="v3-right-bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0f2347" />
        <stop offset="100%" stop-color="#081226" />
      </linearGradient>
      <linearGradient id="v3-ring" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#62e6f4" />
        <stop offset="100%" stop-color="#3476fc" />
      </linearGradient>
    </defs>

    <!-- Left 63.5% Obsidian Background (with full bleed) -->
    <rect x="-14" y="-14" width="174" height="172" fill="#07080b" />
    <!-- Right 36.5% Deep Sapphire Panel (with full bleed) -->
    <rect x="160" y="-14" width="106" height="172" fill="url(#v3-right-bg)" />
    <line x1="160" y1="-14" x2="160" y2="158" stroke="#3476fc" stroke-width="0.7" stroke-opacity="0.7" />

    <!-- LEFT PANEL (Strictly inside x: 18 .. 152) -->
    <g transform="translate(18, 17)">
      <g transform="scale(0.095)">
        <path d="${DS_LOGO_PATH}" fill="#3476fc" />
      </g>
      <text x="20" y="7.5" font-family="${FONT}" font-size="9.2" font-weight="700" fill="#f3f5f8">
        SphereX  <tspan font-size="7.2" font-weight="500" fill="#94a3b8">by DysoSphere</tspan>
      </text>
    </g>

    <!-- 3-Beat Memorable Institutional Hook (12.5 pt Bold — width ~108pt, fits easily in 134pt column) -->
    <text x="18" y="48" font-family="${FONT}" font-size="12.5" font-weight="700" fill="#f3f5f8" letter-spacing="-0.2">
      Stores everything.
    </text>
    <text x="18" y="62.5" font-family="${FONT}" font-size="12.5" font-weight="700" fill="#5c93ff" letter-spacing="-0.2">
      Knows everything.
    </text>
    <text x="18" y="77" font-family="${FONT}" font-size="12.5" font-weight="700" fill="#62e6f4" letter-spacing="-0.2">
      Shares nothing.
    </text>

    <!-- Sub-hook (8.0 pt Semi-Bold — concise so it stays 100% left of x=160!) -->
    <text x="18" y="95" font-family="${FONT}" font-size="8.0" font-weight="600" fill="#e2e8f0">
      Private AI that knows your data
    </text>
    <text x="18" y="106" font-family="${FONT}" font-size="8.0" font-weight="600" fill="#e2e8f0">
      and works only for you.
    </text>

    <text x="18" y="124.5" font-family="${FONT}" font-size="8.0" font-weight="700" fill="#62e6f4">
      dysosphere.ai
    </text>

    <!-- RIGHT PANEL (Strictly inside x: 165 .. 238, center 206) -->
    <g transform="translate(206, 38)">
      <circle cx="0" cy="0" r="16.5" fill="#070d19" stroke="url(#v3-ring)" stroke-width="1.1" />
      <circle cx="0" cy="0" r="19.5" fill="none" stroke="#62e6f4" stroke-opacity="0.28" stroke-width="0.35" />
      <g transform="translate(-8.2, -4.8) scale(0.10)">
        <path d="${DS_LOGO_PATH}" fill="#62e6f4" />
      </g>
    </g>

    <!-- 4 Crisp Enterprise Pillars (7.0 pt Semi-Bold — max width 68pt, stays inside x: 165..238!) -->
    <g transform="translate(165, 73)" font-family="${FONT}" font-size="7.0" font-weight="600" fill="#f3f5f8">
      <circle cx="2.5" cy="-2.4" r="1.4" fill="#62e6f4" />
      <text x="6.5" y="0">On-Premise Local AI</text>

      <circle cx="2.5" cy="11.6" r="1.4" fill="#5c93ff" />
      <text x="6.5" y="14">Petabyte Smart NAS</text>

      <circle cx="2.5" cy="25.6" r="1.4" fill="#3ddc84" />
      <text x="6.5" y="28">Zero Token Bills</text>

      <circle cx="2.5" cy="39.6" r="1.4" fill="#ffc24b" />
      <text x="6.5" y="42">Air-Gapped &amp; HIPAA</text>
    </g>
  `;
}

function renderV3Back(p) {
  const qrPayload = buildQrPayload(p);
  const qrSvg = buildQrSvgGroup(qrPayload, 179, 14, 54, "#07080b", "#ffffff", 3.5);

  return `
    <!-- Left 63.5% Obsidian Panel (with bleed) -->
    <rect x="-14" y="-14" width="174" height="172" fill="#07080b" />
    <!-- Right 36.5% Gallery-White Panel (with bleed) for QR + Handwritten Booth Notes -->
    <rect x="160" y="-14" width="106" height="172" fill="#f4f7fb" />
    <line x1="160" y1="-14" x2="160" y2="158" stroke="#3476fc" stroke-width="0.8" />

    <!-- LEFT PANEL (Strictly inside x: 18 .. 152) -->
    <g transform="translate(18, 16)">
      <g transform="scale(0.082)">
        <path d="${DS_LOGO_PATH}" fill="#3476fc" />
      </g>
      <text x="17" y="6.5" font-family="${FONT}" font-size="8.0" font-weight="700" fill="#f3f5f8">
        DysoSphere  ·  <tspan fill="#62e6f4">SphereX</tspan>
      </text>
    </g>

    <!-- Tier 1: Founder Name (13.2 pt Bold) -->
    <text x="18" y="40" font-family="${FONT}" font-size="13.2" font-weight="700" fill="#f3f5f8" letter-spacing="-0.2">
      ${p.name}
    </text>
    <!-- Tier 2: Role (9.0 pt Semi-Bold) -->
    <text x="18" y="51" font-family="${FONT}" font-size="9.0" font-weight="600" fill="#5c93ff">
      ${p.role}  ·  <tspan fill="#cbd5e1" font-weight="500">Private AI &amp; NAS</tspan>
    </text>

    <line x1="18" y1="57.5" x2="148" y2="57.5" stroke="#ffffff" stroke-opacity="0.14" stroke-width="0.5" />

    <!-- Tier 3: Clean Left-Aligned Contact Stack (8.0 pt / 7.6 pt email — fits strictly left of x=150!) -->
    <g transform="translate(18, 69.5)" font-family="${FONT}" font-size="8.0" fill="#f3f5f8">
      <text x="0" y="0" font-weight="700" fill="#62e6f4">${p.isCompany ? "O" : "M"}</text>
      <text x="11" y="0" font-weight="600">${p.phoneDisplay}</text>

      ${
        !p.isCompany
          ? `
      <text x="0" y="12" font-weight="700" fill="#93c5fd">O</text>
      <text x="11" y="12" font-weight="500" fill="#cbd5e1">${p.companyPhoneDisplay}</text>
      `
          : ""
      }

      <text x="0" y="${p.isCompany ? 12 : 24}" font-weight="700" fill="#62e6f4">E</text>
      <text x="11" y="${p.isCompany ? 12 : 24}" font-size="7.6" font-weight="500">${p.email}</text>

      <text x="0" y="${p.isCompany ? 24 : 36}" font-weight="700" fill="#93c5fd">W</text>
      <text x="11" y="${p.isCompany ? 24 : 36}" font-weight="700" fill="#62e6f4">${p.website}</text>
    </g>

    <text x="18" y="125" font-family="${FONT}" font-size="7.2" font-weight="600" fill="#94a3b8">
      Inquiries: <tspan fill="#cbd5e1">${p.companyEmail}</tspan>
    </text>

    <!-- RIGHT PANEL (Gallery White #f4f7fb, x: 160..252, center 206): QR + Pen-Friendly Note Box -->
    <rect x="177.5" y="12.5" width="57" height="57" rx="4.2" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.5" />
    ${qrSvg}
    <text x="206" y="78" text-anchor="middle" font-family="${FONT}" font-size="7.2" font-weight="700" fill="#0f172a" letter-spacing="0.2">
      SCAN CONTACT
    </text>

    <!-- Pen-Friendly Booth Note Box (x: 168..238) -->
    <g transform="translate(168, 84)" font-family="${FONT}">
      <rect x="0" y="0" width="70" height="44" rx="3.5" fill="#ffffff" stroke="#94a3b8" stroke-width="0.5" stroke-dasharray="1.5,1.2" />
      <text x="5" y="9.5" font-size="7.0" font-weight="700" fill="#3476fc" letter-spacing="0.2">
        BOOTH NOTE:
      </text>
      <line x1="5" y1="21.5" x2="65" y2="21.5" stroke="#cbd5e1" stroke-width="0.4" />
      <line x1="5" y1="33.5" x2="65" y2="33.5" stroke="#cbd5e1" stroke-width="0.4" />
    </g>
  `;
}

// Wrap inner artwork in Clean Trim SVG (252pt x 144pt = 3.50in x 2.00in = 88.9mm x 50.8mm)
function wrapTrimSvg(inner) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="252pt" height="144pt" viewBox="0 0 252 144">
  <clipPath id="trim-clip">
    <rect x="0" y="0" width="252" height="144" rx="0" />
  </clipPath>
  <g clip-path="url(#trim-clip)">
    ${inner}
  </g>
</svg>`;
}

// Wrap inner artwork in Press-Ready Bleed + CropMarks SVG
function wrapBleedSvg(inner) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="280pt" height="172pt" viewBox="-14 -14 280 172">
  <clipPath id="bleed-clip">
    <rect x="-9" y="-9" width="270" height="162" />
  </clipPath>
  <rect x="-14" y="-14" width="280" height="172" fill="#ffffff" />
  <g clip-path="url(#bleed-clip)">
    ${inner}
  </g>
  <!-- Printer Trim Crop Marks at (0,0), (252,0), (0,144), (252,144) -->
  <g stroke="#000000" stroke-width="0.4" fill="none">
    <!-- Top-Left -->
    <line x1="-13" y1="0" x2="-3" y2="0" />
    <line x1="0" y1="-13" x2="0" y2="-3" />
    <!-- Top-Right -->
    <line x1="255" y1="0" x2="265" y2="0" />
    <line x1="252" y1="-13" x2="252" y2="-3" />
    <!-- Bottom-Left -->
    <line x1="-13" y1="144" x2="-3" y2="144" />
    <line x1="0" y1="147" x2="0" y2="157" />
    <!-- Bottom-Right -->
    <line x1="255" y1="144" x2="265" y2="144" />
    <line x1="252" y1="147" x2="252" y2="157" />
  </g>
</svg>`;
}

const VERSIONS = [
  {
    id: "v1",
    slug: "v1_sovereign_icon",
    name: "Version 1 — FINAL: The Pure Monolith",
    renderFront: renderV1Front,
    renderBack: renderV1Back,
  },
  {
    id: "v2",
    slug: "v2_category_thesis",
    name: "Version 2 — The Category-Creator Thesis",
    renderFront: renderV2Front,
    renderBack: renderV2Back,
  },
  {
    id: "v3",
    slug: "v3_architectural_split",
    name: "Version 3 — The Architectural Split & Executive Note",
    renderFront: renderV3Front,
    renderBack: renderV3Back,
  },
];

const generatedFiles = [];

for (const v of VERSIONS) {
  const frontInner = v.renderFront();
  const frontTrimPath = path.join(SVG_DIR, `${v.id}_front.svg`);
  const frontBleedPath = path.join(BLEED_SVG_DIR, `${v.id}_front_bleed.svg`);
  fs.writeFileSync(frontTrimPath, wrapTrimSvg(frontInner));
  fs.writeFileSync(frontBleedPath, wrapBleedSvg(frontInner));
  generatedFiles.push({ version: v.id, side: "front", profile: "all", trimSvg: frontTrimPath, bleedSvg: frontBleedPath });

  for (const p of PROFILES) {
    const backInner = v.renderBack(p);
    const backTrimPath = path.join(SVG_DIR, `${v.id}_back_${p.id}.svg`);
    const backBleedPath = path.join(BLEED_SVG_DIR, `${v.id}_back_${p.id}_bleed.svg`);
    fs.writeFileSync(backTrimPath, wrapTrimSvg(backInner));
    fs.writeFileSync(backBleedPath, wrapBleedSvg(backInner));
    generatedFiles.push({ version: v.id, side: "back", profile: p.id, trimSvg: backTrimPath, bleedSvg: backBleedPath });
  }
}

fs.writeFileSync(path.join(OUT_DIR, "manifest.json"), JSON.stringify({ company: COMPANY, profiles: PROFILES, files: generatedFiles }, null, 2));
console.log(`Generated ${generatedFiles.length} Golden-Standard trim SVGs and ${generatedFiles.length} press-bleed SVGs in true physical points (252x144 pt).`);
