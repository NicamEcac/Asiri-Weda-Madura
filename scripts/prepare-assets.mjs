/**
 * Generates web-ready logo derivatives from the ORIGINAL logo in /assets.
 * The original file is only read, never modified.
 *
 *   npm run assets
 *
 * Outputs:
 *   public/assets/logo/asiri-logo-sage.png   – sage mark on transparent background (light sections)
 *   public/assets/logo/asiri-logo-ivory.png  – ivory mark on transparent background (dark sections)
 *   app/icon.png, app/apple-icon.png          – favicons
 *   public/og-image.jpg                       – Open Graph share image
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SRC = path.join(root, "assets", "asiri logo.png");
const OUT = path.join(root, "public", "assets", "logo");
fs.mkdirSync(OUT, { recursive: true });

const SAGE = [0x95, 0xa9, 0x5f]; // sampled from the supplied logo
const IVORY = [0xf7, 0xf6, 0xef];
const FOREST = "#132A13";

const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });

/** Un-composite the white background: alpha from how far each channel moved toward the sage ink. */
function recolor(ink) {
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    let a = 0;
    for (let c = 0; c < 3; c++) a = Math.max(a, (255 - data[i + c]) / (255 - SAGE[c]));
    a = Math.min(1, a);
    a = a < 0.04 ? 0 : a;
    out[j] = ink[0]; out[j + 1] = ink[1]; out[j + 2] = ink[2]; out[j + 3] = Math.round(a * 255);
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } });
}

async function variant(name, ink) {
  const trimmed = await recolor(ink).png().toBuffer();
  const buf = await sharp(trimmed).trim({ threshold: 1 }).toBuffer();
  await sharp(buf).resize(800, 800, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(path.join(OUT, `${name}.png`));
  return buf;
}

const sageBuf = await variant("asiri-logo-sage", SAGE);
const ivoryBuf = await variant("asiri-logo-ivory", IVORY);

// Favicons: sage mark on a deep-forest rounded tile.
async function icon(size, file) {
  const pad = Math.round(size * 0.14);
  const mark = await sharp(sageBuf).resize(size - pad * 2, size - pad * 2, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  const r = Math.round(size * 0.22);
  const bg = Buffer.from(`<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" fill="${FOREST}"/></svg>`);
  await sharp(bg).composite([{ input: mark, left: pad, top: pad }]).png().toFile(path.join(root, "app", file));
}
fs.mkdirSync(path.join(root, "app"), { recursive: true });
await icon(512, "icon.png");
await icon(180, "apple-icon.png");

// Open Graph image (1200x630)
const ogMark = await sharp(ivoryBuf).resize(300, 300, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
const ogBg = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="${FOREST}"/>
  <circle cx="600" cy="230" r="190" fill="none" stroke="#91A85C" stroke-opacity="0.35" stroke-width="1.5"/>
  <circle cx="600" cy="230" r="220" fill="none" stroke="#91A85C" stroke-opacity="0.15" stroke-width="1"/>
  <text x="600" y="500" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="58" fill="#F7F6EF">Asiri Weda Medura</text>
  <text x="600" y="560" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="24" letter-spacing="6" fill="#91A85C">AYURVEDIC MEDICAL CENTRE · MEDAWACHCHIYA</text>
</svg>`);
await sharp(ogBg).composite([{ input: ogMark, left: 450, top: 80 }]).jpeg({ quality: 86 }).toFile(path.join(root, "public", "og-image.jpg"));

console.log("Logo derivatives written.");
