// Renders public/og.jpg (1200×630) and public/apple-touch-icon.png from local assets.
// Usage: node scripts/make-og.mjs
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const hero = readFileSync(resolve(root, "public/media/hero/hero-1280.jpg")).toString("base64");

const html = `<!doctype html><html><head><style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; font-family: "Segoe UI", system-ui, sans-serif; color: #fff; overflow: hidden; position: relative; background: #0a2a22; }
  .bg { position: absolute; inset: 0; background: url(data:image/jpeg;base64,${hero}) center 40% / cover; }
  .tint { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(4,20,15,.88) 0%, rgba(4,20,15,.55) 55%, rgba(4,20,15,.15) 100%); }
  .wrap { position: absolute; inset: 64px 72px; display: flex; flex-direction: column; justify-content: space-between; }
  .logo { display: flex; align-items: center; gap: 14px; font-weight: 600; letter-spacing: .14em; font-size: 26px; }
  .logo small { display: block; font-size: 12px; letter-spacing: .42em; opacity: .7; margin-top: 4px; font-weight: 500; }
  h1 { font-size: 76px; line-height: .98; letter-spacing: -.035em; font-weight: 600; max-width: 12ch; }
  .row { display: flex; gap: 12px; }
  .pill { padding: 10px 20px; border-radius: 999px; background: rgba(255,255,255,.12); border: 1px solid rgba(255,255,255,.22); font-size: 18px; }
  .pill.b { background: #2e7bff; border-color: #2e7bff; }
</style></head><body>
  <div class="bg"></div><div class="tint"></div>
  <div class="wrap">
    <div class="logo">
      <svg width="44" height="44" viewBox="0 0 32 32"><defs><mask id="m"><rect width="32" height="32" fill="#fff"/><path d="M3.5 23.5C10 15.5 18.5 11.5 29.5 9.5" stroke="#000" stroke-width="2.6" fill="none" stroke-linecap="round"/></mask></defs><circle cx="16" cy="16" r="12" fill="#7FE0D2" mask="url(#m)"/></svg>
      <div>SOLVANE<small>ENERGY</small></div>
    </div>
    <h1>Clean energy, engineered for open skies.</h1>
    <div class="row"><span class="pill">Solar · Wind · Storage</span><span class="pill b">Concept by bader.salis</span></div>
  </div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: "load" });
const png = await page.screenshot({ type: "png" });
await browser.close();
await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(resolve(root, "public/og.jpg"));

await sharp(readFileSync(resolve(root, "public/favicon.svg")), { density: 600 })
  .resize(180, 180)
  .png()
  .toFile(resolve(root, "public/apple-touch-icon.png"));

console.log("og.jpg + apple-touch-icon.png written");
