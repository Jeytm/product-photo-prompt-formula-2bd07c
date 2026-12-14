import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = [
  "FORMULA (swap brackets): Studio e-commerce photo of [product: material+color+size], [hero detail to camera], centered 3/4 view on [surface], seamless [background] backdrop; lighting: [softbox left 45°, fill card right, rim light behind]; camera: [eye-level/15° above, 85mm f/8, sharp front-to-back]; style: [premium catalog, true color, crisp texture, soft shadow, negative space]; no hands/props/text/logos/glare/distortion.",
  "EXAMPLE: Studio photo of a matte sage stoneware mug (350ml), speckled glaze, handle right, centered 3/4 view on pale oak, seamless warm-ivory backdrop; softbox left 45°, fill card right, rim light behind; eye-level, 85mm f/8; premium catalog, true color, crisp texture, soft shadow, negative space; no hands/props/text/logos/glare/distortion.",
].join("\n");

const words = entry.trim().split(/\s+/).length;
if (entry.length < 1 || entry.length > 780) {
  throw new Error(`entry length ${entry.length} outside gate 1-780`);
}
if (words >= 120) {
  throw new Error(`entry has ${words} words, must stay under 120`);
}
const bytes = Buffer.byteLength(entry, "utf8");
if (bytes > 780) {
  throw new Error(`entry is ${bytes} bytes, over the 780 gate`);
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", "utf8");
console.log(`wrote ${out}: ${entry.length} chars, ${words} words`);
