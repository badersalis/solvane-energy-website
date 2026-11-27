// Full-page captures of every page at desktop and mobile widths (for visual QA).
// Usage: node scripts/capture-pages.mjs [baseUrl] [outDir]
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";

const base = process.argv[2] ?? "http://localhost:4173";
const out = process.argv[3] ?? "docs/qa/captures";
mkdirSync(out, { recursive: true });

const pages = [
  ["home", "/en/"],
  ["solutions", "/en/solutions/"],
  ["solution-ci", "/en/solutions/commercial-industrial/"],
  ["projects", "/en/projects/"],
  ["project-thies", "/en/projects/thies-hybrid/"],
  ["estimator", "/en/estimator/"],
  ["contact", "/en/contact/?type=home&kwh=667&kwp=3.4"],
  ["about", "/en/about/"],
  ["privacy", "/fr/privacy/"],
  ["404", "/en/nope/"],
];
const viewports = [
  ["desktop", { width: 1440, height: 900 }, 1],
  ["mobile", { width: 390, height: 844 }, 2],
];

const browser = await chromium.launch();
for (const [vp, size, dpr] of viewports) {
  const ctx = await browser.newContext({ viewport: size, deviceScaleFactor: dpr, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  for (const [name, path] of pages) {
    await page.goto(base + path, { waitUntil: "networkidle" });
    // Scroll through so lazy images load.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${out}/${name}-${vp}.png`, fullPage: true });
  }
  if (errors.length) console.log(vp, "console errors:", errors);
  await ctx.close();
}
await browser.close();
console.log("captured", pages.length * viewports.length);
