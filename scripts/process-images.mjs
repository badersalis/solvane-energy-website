// Generates responsive, teal-friendly AVIF/WebP/JPG variants from assets-src/photos.
// Usage: node scripts/process-images.mjs <srcFile> <outName> [widths]
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";

const [, , src, outName, widthsArg] = process.argv;
if (!src || !outName) {
  console.error("usage: node scripts/process-images.mjs <src> <public/media/... base path> [640,1280,1920,2560]");
  process.exit(1);
}
const widths = (widthsArg ?? "640,1280,1920,2560").split(",").map(Number);
mkdirSync(dirname(outName), { recursive: true });
for (const w of widths) {
  const base = sharp(src).resize({ width: w, withoutEnlargement: true });
  await base.clone().avif({ quality: 52, effort: 6 }).toFile(`${outName}-${w}.avif`);
  await base.clone().webp({ quality: 74 }).toFile(`${outName}-${w}.webp`);
  await base.clone().jpeg({ quality: 78, mozjpeg: true }).toFile(`${outName}-${w}.jpg`);
}
// tiny blurred placeholder (base64) for instant paint
const ph = await sharp(src).resize(24).blur(2).jpeg({ quality: 50 }).toBuffer();
console.log(`${outName} placeholder: data:image/jpeg;base64,${ph.toString("base64")}`);
