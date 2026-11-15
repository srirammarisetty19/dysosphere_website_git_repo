// Exports profile data + QR module matrices (same lib & payload as generate_cards.mjs)
// so the CMYK PDF builder (build_cmyk_pdf.py) draws identical QR codes.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const QRCode = require("/opt/homebrew/lib/node_modules/npm/node_modules/qrcode-terminal/vendor/QRCode");
const QRErrorCorrectLevel = require("/opt/homebrew/lib/node_modules/npm/node_modules/qrcode-terminal/vendor/QRCode/QRErrorCorrectLevel");

const src = fs.readFileSync(new URL("./generate_cards.mjs", import.meta.url), "utf8");
const start = src.indexOf("export const PROFILES = [") + "export const PROFILES = ".length;
const end = src.indexOf("];", start) + 1;
const PROFILES = eval("(" + src.slice(start, end) + ")");

const logoMatch = src.match(/const DS_LOGO_PATH =\s*"([^"]+)"/);

function buildQrPayload(p) {
  const tels = `TEL:${p.phoneRaw};`;
  return `MECARD:N:${p.lastName},${p.firstName};ORG:DysoSphere;${tels}EMAIL:${p.email};URL:dysosphere.ai;;`;
}

const out = { logoPath: logoMatch[1], profiles: [] };
for (const p of PROFILES) {
  const payload = buildQrPayload(p);
  const qr = new QRCode(-1, QRErrorCorrectLevel.M);
  qr.addData(payload);
  qr.make();
  const n = qr.getModuleCount();
  const matrix = [];
  for (let r = 0; r < n; r++) {
    const row = [];
    for (let c = 0; c < n; c++) row.push(qr.isDark(r, c) ? 1 : 0);
    matrix.push(row);
  }
  out.profiles.push({ ...p, role: p.role.replace("&amp;", "&"), qrPayload: payload, qrMatrix: matrix });
}

const dest = path.join(path.dirname(new URL(import.meta.url).pathname), "card_data.json");
fs.writeFileSync(dest, JSON.stringify(out, null, 2));
console.log(`Wrote ${dest} (${out.profiles.length} profiles, QR ${out.profiles[0].qrMatrix.length}x${out.profiles[0].qrMatrix.length})`);
