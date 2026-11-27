// Captures screenshots of the local export for review and showcase.
// Usage: node scripts/capture.mjs <outDir> [baseUrl]
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";

const outDir = process.argv[2] ?? "docs/design/cp1";
const base = process.argv[3] ?? "http://localhost:4173";
mkdirSync(outDir, { recursive: true });

const shots = [
  { name: "home-desktop-1440", path: "/en/", w: 1440, h: 900 },
  { name: "home-desktop-1920", path: "/en/", w: 1920, h: 1080 },
  { name: "home-fr-desktop-1440", path: "/fr/", w: 1440, h: 900 },
  { name: "home-mobile-390", path: "/en/", w: 390, h: 844, mobile: true },
  { name: "home-mobile-menu-390", path: "/en/", w: 390, h: 844, mobile: true, menu: true },
  { name: "home-full-1440", path: "/en/", w: 1440, h: 900, full: true },
];

const browser = await chromium.launch();
for (const s of shots) {
  const ctx = await browser.newContext({
    viewport: { width: s.w, height: s.h },
    deviceScaleFactor: s.mobile ? 3 : 1,
    isMobile: !!s.mobile,
    hasTouch: !!s.mobile,
  });
  const page = await ctx.newPage();
  await page.goto(base + s.path, { waitUntil: "networkidle" });
  await page.waitForTimeout(3200); // let entrance animations settle
  if (s.menu) {
    await page.getByRole("button", { name: /open menu/i }).click();
    await page.waitForTimeout(900);
  }
  await page.screenshot({ path: `${outDir}/${s.name}.png`, fullPage: !!s.full });
  console.log("captured", s.name);
  await ctx.close();
}
await browser.close();
