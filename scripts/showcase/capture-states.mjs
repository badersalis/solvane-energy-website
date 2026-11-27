// Captures real UI states for the Behance / social package, plus GIF frames and a scroll video.
// Usage: node scripts/showcase/capture-states.mjs [baseUrl]
import { chromium } from "@playwright/test";
import { mkdirSync, readdirSync, renameSync, rmSync } from "node:fs";
import sharp from "sharp";

const base = process.argv[2] ?? "http://localhost:4173";
const OUT = "docs/content/behance/captures";
mkdirSync(OUT, { recursive: true });
const shot = (page, name, opts = {}) => page.screenshot({ path: `${OUT}/${name}.png`, ...opts });
const settle = (page, ms = 1800) => page.waitForTimeout(ms);
async function scrollThrough(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 50));
    }
    window.scrollTo(0, 0);
  });
}

const browser = await chromium.launch();

// ── Desktop ────────────────────────────────────────────────
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();

  await page.goto(`${base}/en/`, { waitUntil: "networkidle" });
  await settle(page, 2600);
  await shot(page, "d-home-hero");
  await scrollThrough(page);
  await settle(page, 600);
  await shot(page, "d-home-full", { fullPage: true });

  await page.goto(`${base}/fr/`, { waitUntil: "networkidle" });
  await settle(page, 2600);
  await shot(page, "d-home-hero-fr");

  await page.goto(`${base}/en/estimator/`, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "header{visibility:hidden}" });
  await settle(page);
  const est = page.locator("section.bg-mist").first();
  await est.screenshot({ path: `${OUT}/d-estimator.png` });
  await page.locator("summary", { hasText: "Assumptions" }).click();
  await page.getByRole("radio", { name: /Industrial/ }).check({ force: true });
  await page.getByLabel("Monthly electricity bill").fill("4500000");
  await settle(page, 400);
  await est.screenshot({ path: `${OUT}/d-estimator-industrial.png` });
  await page.getByLabel("Monthly electricity bill").fill("0");
  await settle(page, 300);
  await est.screenshot({ path: `${OUT}/d-estimator-error.png` });

  await page.goto(`${base}/en/contact/?type=home&kwh=667&kwp=3.4`, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "header{visibility:hidden}" });
  await settle(page);
  const form = page.locator("form");
  await form.screenshot({ path: `${OUT}/d-form-prefilled.png` });
  await page.getByRole("button", { name: "Send request" }).click();
  await settle(page, 300);
  await form.screenshot({ path: `${OUT}/d-form-errors.png` });
  await page.getByLabel("Full name").fill("Awa Demo");
  await page.getByLabel("Email").fill("awa@example.com");
  await page.getByLabel("Country").fill("Côte d'Ivoire");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Send request" }).click();
  await settle(page, 1200);
  await page.getByRole("status").screenshot({ path: `${OUT}/d-form-success.png` });

  await page.goto(`${base}/en/projects/`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /^Utility/ }).click();
  await scrollThrough(page);
  await settle(page, 800);
  await page.evaluate(() => window.scrollTo(0, 420));
  await settle(page, 800);
  await shot(page, "d-projects-filtered");

  await page.goto(`${base}/en/projects/thies-hybrid/`, { waitUntil: "networkidle" });
  await settle(page, 2000);
  await shot(page, "d-case-study");
  await scrollThrough(page);
  await settle(page, 600);
  await shot(page, "d-case-study-full", { fullPage: true });
  await page.getByRole("button", { name: "Open image 1 of 3" }).click();
  await settle(page, 1200);
  await shot(page, "d-lightbox");

  await page.goto(`${base}/en/solutions/commercial-industrial/`, { waitUntil: "networkidle" });
  await settle(page, 2000);
  await shot(page, "d-solution");

  await ctx.close();
}

// ── Mobile ─────────────────────────────────────────────────
{
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
  });
  const page = await ctx.newPage();
  await page.goto(`${base}/en/`, { waitUntil: "networkidle" });
  await settle(page, 2600);
  await shot(page, "m-home-hero");
  await page.getByRole("button", { name: "Open menu" }).click();
  await settle(page, 900);
  await shot(page, "m-menu");
  await page.keyboard.press("Escape");

  await page.goto(`${base}/en/estimator/`, { waitUntil: "networkidle" });
  await settle(page);
  await page.locator("[aria-labelledby]").filter({ hasText: "Your estimate" }).first().scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, -90));
  await settle(page, 600);
  await shot(page, "m-estimator-result");
  await page.evaluate(() => window.scrollTo(0, 330));
  await settle(page, 600);
  await shot(page, "m-estimator-inputs");

  await page.goto(`${base}/en/contact/?type=home&kwh=667&kwp=3.4`, { waitUntil: "networkidle" });
  await page.evaluate(() => window.scrollTo(0, 360));
  await settle(page, 800);
  await shot(page, "m-form");

  await page.goto(`${base}/en/projects/cocody-residence/`, { waitUntil: "networkidle" });
  await settle(page, 2000);
  await shot(page, "m-case-study");
  await ctx.close();
}

// ── GIF frames: estimator reacting to input ─────────────────
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 760 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(`${base}/en/estimator/`, { waitUntil: "networkidle" });
  await page.evaluate(() => window.scrollTo(0, 300));
  await settle(page, 1200);
  const frames = [];
  const grab = async (n = 1) => {
    const buf = await page.screenshot({ clip: { x: 40, y: 20, width: 1200, height: 700 } });
    for (let i = 0; i < n; i++) frames.push(buf);
  };
  await grab(6);
  const amount = page.getByLabel("Monthly electricity bill");
  for (const v of ["8", "80", "800", "8000", "80000", "120000"]) {
    await amount.fill(v);
    await page.waitForTimeout(80);
    await grab(2);
  }
  await grab(4);
  const slider = page.getByRole("slider");
  for (const v of [50, 60, 70, 80, 90, 100]) {
    await slider.fill(String(v));
    await page.waitForTimeout(60);
    await grab(2);
  }
  await grab(4);
  for (const site of ["Business", "Industrial"]) {
    await page.getByRole("radio", { name: site }).check({ force: true });
    await page.waitForTimeout(80);
    await grab(4);
  }
  await page.getByRole("radio", { name: /Southern Europe/ }).check({ force: true });
  await page.waitForTimeout(80);
  await grab(8);
  const resized = await Promise.all(frames.map((f) => sharp(f).resize(1000).png().toBuffer()));
  await sharp(resized, { join: { animated: true } })
    .gif({ delay: 140, loop: 0, effort: 7, colours: 128 })
    .toFile(`${OUT}/../estimator-live.gif`);
  await ctx.close();
}

// ── Vertical scroll video (TikTok / Reels draft) ───────────
{
  const vdir = `${OUT}/../video-tmp`;
  rmSync(vdir, { recursive: true, force: true });
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 693 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    recordVideo: { dir: vdir, size: { width: 720, height: 1280 } },
  });
  const page = await ctx.newPage();
  await page.goto(`${base}/en/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(3000);
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y < h - 700; y += 6) {
      window.scrollTo(0, y);
      await new Promise((r) => requestAnimationFrame(r));
    }
  });
  await page.waitForTimeout(800);
  await page.goto(`${base}/en/estimator/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  await page.evaluate(() => window.scrollTo({ top: 300, behavior: "smooth" }));
  await page.waitForTimeout(800);
  await page.getByLabel("Monthly electricity bill").pressSequentially("0", { delay: 300 });
  await page.waitForTimeout(1500);
  await ctx.close();
  const file = readdirSync(vdir).find((f) => f.endsWith(".webm"));
  if (file) renameSync(`${vdir}/${file}`, `${OUT}/../scroll-walkthrough-mobile.webm`);
  rmSync(vdir, { recursive: true, force: true });
}

await browser.close();
console.log("showcase captures written to", OUT);
