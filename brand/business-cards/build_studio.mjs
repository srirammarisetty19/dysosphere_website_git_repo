// ============================================================================
// Builds the self-contained Interactive Business Card Studio HTML Artifact
// ============================================================================

import fs from "node:fs";
import path from "node:path";

const BASE_DIR = path.resolve(import.meta.dirname);
const SVG_DIR = path.join(BASE_DIR, "svg");
const manifest = JSON.parse(fs.readFileSync(path.join(BASE_DIR, "manifest.json"), "utf8"));

const svgMap = {};
for (const f of manifest.files) {
  const key = f.side === "front" ? `${f.version}_front` : `${f.version}_back_${f.profile}`;
  // Make gradient/clip IDs unique per key so multiple SVGs on the same HTML page never collide
  let raw = fs.readFileSync(f.trimSvg, "utf8")
    .replace(/<\?xml[^?]*\?>\s*/g, "")
    .replace(/width="2100"\s+height="1200"/g, 'class="w-full h-auto block rounded-xl shadow-2xl"')
    .replace(/id="([^"]+)"/g, `id="${key}_$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${key}_$1)`);
  svgMap[key] = raw;
}

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DysoSphere · SphereX — Business Card Studio</title>
  <script src="https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js"></script>
  <style>
    @media print {
      body { background: #ffffff !important; padding: 0 !important; }
      .no-print { display: none !important; }
      .print-sheet { display: block !important; }
      .print-card {
        width: 88.9mm !important;
        height: 50.8mm !important;
        page-break-inside: avoid;
        margin: 6mm auto !important;
        border: 0.25pt solid #cbd5e1;
      }
    }
    .guide-trim {
      outline: 1.5px dashed rgba(52, 118, 252, 0.85);
      outline-offset: -2px;
    }
    .guide-safe::after {
      content: "";
      position: absolute;
      inset: 4.5%;
      border: 1.5px dashed rgba(61, 220, 132, 0.75);
      border-radius: 6px;
      pointer-events: none;
    }
  </style>
</head>
<body class="bg-[var(--background)] text-[var(--foreground)] antialiased p-5 md:p-7">
  <div class="max-w-6xl mx-auto space-y-6">
    <!-- Header -->
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-5 md:p-6 shadow-sm no-print">
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold tracking-wider uppercase mb-2">
            <span>●</span> AI Conference Booth · Print-Ready Suite (3.5 × 2 in · 600 DPI)
          </div>
          <h1 class="text-xl md:text-2xl font-bold text-[var(--foreground)]">
            DysoSphere (SphereX) — 3 Research-Driven Business Card Versions
          </h1>
          <p class="text-sm text-[var(--muted-foreground)] mt-1">
            Switch between the 3 research-backed versions and all 3 founders (+ company overflow card). Every QR code encodes an offline-capable vCard with direct + office numbers, emails, and dysosphere.ai.
          </p>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <button id="btn-guides" onclick="toggleGuides()" class="px-3.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] text-xs font-semibold hover:opacity-90 transition cursor-pointer">
            Show Safe Zone Guides
          </button>
          <button onclick="window.print()" class="px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-500 transition cursor-pointer shadow">
            Print / Save Current View
          </button>
        </div>
      </div>

      <!-- Controls Row -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5 pt-5 border-t border-[var(--border)]">
        <!-- Version Selector -->
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)] mb-2">
            1. Select Design Version (Research Strategy)
          </label>
          <div class="grid grid-cols-3 gap-2" id="version-tabs">
            <button onclick="setVersion('v1')" data-v="v1" class="v-tab px-3 py-2.5 rounded-xl border text-left transition cursor-pointer">
              <div class="text-xs font-bold">Version 1 ⭐</div>
              <div class="text-xs opacity-75 truncate">Hardware-Halo Minimalist</div>
            </button>
            <button onclick="setVersion('v2')" data-v="v2" class="v-tab px-3 py-2.5 rounded-xl border text-left transition cursor-pointer">
              <div class="text-xs font-bold">Version 2</div>
              <div class="text-xs opacity-75 truncate">Category Hook &amp; Outcomes</div>
            </button>
            <button onclick="setVersion('v3')" data-v="v3" class="v-tab px-3 py-2.5 rounded-xl border text-left transition cursor-pointer">
              <div class="text-xs font-bold">Version 3</div>
              <div class="text-xs opacity-75 truncate">Enterprise Split + Note Box</div>
            </button>
          </div>
        </div>

        <!-- Founder Selector -->
        <div>
          <label class="block text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)] mb-2">
            2. Select Founder / Card Holder
          </label>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2" id="profile-tabs">
            <button onclick="setProfile('sriram')" data-p="sriram" class="p-tab px-3 py-2.5 rounded-xl border text-left transition cursor-pointer">
              <div class="text-xs font-bold">Sriram M</div>
              <div class="text-xs opacity-75">+91 94917 97226</div>
            </button>
            <button onclick="setProfile('akash')" data-p="akash" class="p-tab px-3 py-2.5 rounded-xl border text-left transition cursor-pointer">
              <div class="text-xs font-bold">Akash P</div>
              <div class="text-xs opacity-75">+91 94251 12482</div>
            </button>
            <button onclick="setProfile('mayank')" data-p="mayank" class="p-tab px-3 py-2.5 rounded-xl border text-left transition cursor-pointer">
              <div class="text-xs font-bold">Mayank S</div>
              <div class="text-xs opacity-75">+91 98755 57630</div>
            </button>
            <button onclick="setProfile('company')" data-p="company" class="p-tab px-3 py-2.5 rounded-xl border text-left transition cursor-pointer">
              <div class="text-xs font-bold">Booth Card</div>
              <div class="text-xs opacity-75">+91 98666 46713</div>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Research Strategy Banner for Active Version -->
    <div id="version-rationale" class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-5 shadow-sm no-print"></div>

    <!-- Front & Back Live Card Stage -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
      <!-- Front Side -->
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-5 shadow-sm">
        <div class="flex items-center justify-between mb-3 no-print">
          <span class="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
            Side A · Brand Front (Shared Across All 3 Founders)
          </span>
          <span class="text-xs text-blue-400 font-medium">3.5 × 2.0 in (88.9 × 50.8 mm)</span>
        </div>
        <div id="stage-front" class="relative rounded-xl overflow-hidden print-card"></div>
      </div>

      <!-- Back Side -->
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-5 shadow-sm">
        <div class="flex items-center justify-between mb-3 no-print">
          <span id="back-label" class="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
            Side B · Founder Back (Personalized + Native vCard QR)
          </span>
          <span class="text-xs text-emerald-400 font-medium">Scannable Offline vCard 3.0</span>
        </div>
        <div id="stage-back" class="relative rounded-xl overflow-hidden print-card"></div>
      </div>
    </div>

    <!-- All 3 Founders Quick View Row for Current Version -->
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-5 md:p-6 shadow-sm no-print">
      <h2 class="text-base font-bold text-[var(--foreground)] mb-1">
        All 3 Founders' Personalized Backs (Current Version)
      </h2>
      <p class="text-xs text-[var(--muted-foreground)] mb-4">
        Click any founder card below to inspect it at full size above. Each card includes both their direct mobile and the company number (+91 98666 46713).
      </p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4" id="all-founders-row"></div>
    </div>
  </div>

  <script>
    const SVGS = ${JSON.stringify(svgMap)};

    const RATIONALES = {
      v1: {
        badge: "Version 1 · Recommended Flagship (Apple / Linear Hardware Aesthetic)",
        title: "The Hardware-Halo Minimalist",
        why: "Built on Tactile Memory & Negative-Space Research: non-white matte dark cards (#07080B) with >55% breathing room and a Spot-UV glowing ring (echoing the physical SphereX appliance on your booth table) are kept up to 10× longer than cluttered cards.",
        hook: "“Private AI that knows your data — and works only for you.”",
        finish: "Recommended Print Spec: 450 GSM Soft-Touch Matte + Raised Spot UV on the SphereX Ring & DS Logo."
      },
      v2: {
        badge: "Version 2 · High-Recall Problem-Solver (Beats the '3-Week Conference Purge')",
        title: "The Category Hook & Outcome Magnet",
        why: "Built on Context-Recall Research: 63% of trade-show cards are thrown away because 3 weeks later the buyer forgets what the company actually does. Pairing an instant mental model (“Your own ChatGPT + Google Drive”) with 3 concrete ROI outcomes turns the card into a mini-pitch on their desk.",
        hook: "“Your own ChatGPT + Google Drive. Running in your office. Owned by you.”",
        finish: "Recommended Print Spec: 400–450 GSM Matte Lamination with crisp high-contrast outcome tiles."
      },
      v3: {
        badge: "Version 3 · High-Volume Booth Closer (Dual-Tone + Writeable Booth Note Box)",
        title: "The Enterprise Split & Booth-Note Edition",
        why: "Built on Trade-Show Behavioral Commitment: prospects are 3× more likely to reply when a card has a handwritten follow-up note (“Quote 40TB clinic”, “Legal PDF demo Tue”). Because normal pens cannot write on dark matte cards, Version 3 pairs a 62% Obsidian left panel with a 38% uncoated Ice-White right panel for instant QR scanning + handwritten booth notes.",
        hook: "“Stores everything. Knows everything. Shares nothing.”",
        finish: "Recommended Print Spec: 400 GSM Uncoated Cotton or Matte Cardstock (so ballpoint pens write effortlessly on the white panel)."
      }
    };

    const PROFILE_NAMES = {
      sriram: "Sriram Marisetty (Co-Founder · +91 94917 97226)",
      akash: "Akash Pahariya (Co-Founder · +91 94251 12482)",
      mayank: "Mayank Sensharma (Co-Founder · +91 98755 57630)",
      company: "DysoSphere Booth Card (contact@dysosphere.ai · +91 98666 46713)"
    };

    let currentVersion = "v1";
    let currentProfile = "sriram";
    let showGuides = false;

    function render() {
      // Update tabs
      document.querySelectorAll(".v-tab").forEach(btn => {
        const active = btn.dataset.v === currentVersion;
        btn.className = "v-tab px-3 py-2.5 rounded-xl border text-left transition cursor-pointer " +
          (active ? "border-blue-500 bg-blue-500/15 text-[var(--foreground)] shadow-sm" : "border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]");
      });
      document.querySelectorAll(".p-tab").forEach(btn => {
        const active = btn.dataset.p === currentProfile;
        btn.className = "p-tab px-3 py-2.5 rounded-xl border text-left transition cursor-pointer " +
          (active ? "border-blue-500 bg-blue-500/15 text-[var(--foreground)] shadow-sm" : "border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]");
      });

      // Rationale box
      const r = RATIONALES[currentVersion];
      document.getElementById("version-rationale").innerHTML = \`
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
          <span class="text-xs font-bold uppercase tracking-wider text-blue-400">\${r.badge}</span>
          <span class="text-xs text-[var(--muted-foreground)]">\${r.finish}</span>
        </div>
        <div class="text-sm font-semibold text-[var(--foreground)] mb-1">Lead Attraction Hook: <span class="text-blue-400">\${r.hook}</span></div>
        <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">\${r.why}</p>
      \`;

      // Stages
      const frontEl = document.getElementById("stage-front");
      const backEl = document.getElementById("stage-back");
      frontEl.innerHTML = SVGS[\`\${currentVersion}_front\`];
      backEl.innerHTML = SVGS[\`\${currentVersion}_back_\${currentProfile}\`];

      document.getElementById("back-label").textContent = "Side B · " + PROFILE_NAMES[currentProfile];

      // Guides
      [frontEl, backEl].forEach(el => {
        el.classList.toggle("guide-trim", showGuides);
        el.classList.toggle("guide-safe", showGuides);
      });

      // All 3 founders row
      const rowEl = document.getElementById("all-founders-row");
      rowEl.innerHTML = ["sriram", "akash", "mayank"].map(pid => \`
        <div onclick="setProfile('\${pid}')" class="cursor-pointer rounded-xl p-2 border transition \${pid === currentProfile ? 'border-blue-500 bg-blue-500/10' : 'border-[var(--border)] hover:border-blue-400/50'}">
          <div class="text-xs font-semibold mb-1.5 px-1 text-[var(--foreground)]">\${PROFILE_NAMES[pid]}</div>
          \${SVGS[\`\${currentVersion}_back_\${pid}\`]}
        </div>
      \`).join("");
    }

    function setVersion(v) { currentVersion = v; render(); }
    function setProfile(p) { currentProfile = p; render(); }
    function toggleGuides() {
      showGuides = !showGuides;
      document.getElementById("btn-guides").textContent = showGuides ? "Hide Safe Zone Guides" : "Show Safe Zone Guides";
      render();
    }

    render();
  </script>
</body>
</html>`;

const outPath = process.argv[2] || path.join(BASE_DIR, "business_card_studio.html");
fs.writeFileSync(outPath, html);
console.log("Wrote studio HTML to", outPath);

