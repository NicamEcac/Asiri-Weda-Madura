/**
 * Builds web-optimised WOFF2 subsets of the Sinhala Unicode fonts supplied in /assets.
 * The original .ttf files are only read, never modified.
 *
 *   npm run fonts
 *
 * Keeps the full Sinhala block (U+0D80–0DFF), ZWJ/ZWNJ and Basic Latin + common
 * punctuation. OpenType shaping rules (conjuncts, vowel signs) are retained.
 */
import subsetFont from "subset-font";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(root, "app", "fonts");
fs.mkdirSync(OUT, { recursive: true });

const ranges = [
  [0x0020, 0x007e], // Basic Latin
  [0x00a0, 0x00ff], // Latin-1 (©, ·, etc.)
  [0x0d80, 0x0dff], // Sinhala
  [0x200b, 0x200d], // ZWSP, ZWNJ, ZWJ (needed for Sinhala conjunct control)
  [0x2010, 0x2027], // dashes, quotes, ellipsis
];
let text = "";
for (const [a, b] of ranges) for (let c = a; c <= b; c++) text += String.fromCodePoint(c);

const fonts = ["AbhayaUni", "BindumathiUni", "GanganeeUni", "MalithiUni"];
for (const name of fonts) {
  const src = path.join(root, "assets", `${name}-Regular.ttf`);
  if (!fs.existsSync(src)) { console.warn("missing", src); continue; }
  const input = fs.readFileSync(src);
  const out = await subsetFont(input, text, { targetFormat: "woff2" });
  fs.writeFileSync(path.join(OUT, `${name}-Regular.woff2`), out);
  console.log(`${name}: ${Math.round(input.length / 1024)} KB → ${Math.round(out.length / 1024)} KB`);
}
