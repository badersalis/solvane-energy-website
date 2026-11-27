// Composes the Behance modules from real captures (docs/content/behance/captures) and renders them.
// Usage: node scripts/showcase/build-behance.mjs   (run capture-states.mjs first, and `npm run build` for the font)
import { chromium } from "@playwright/test";
import { mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const root = resolve(import.meta.dirname, "../..");
const CAP = resolve(root, "docs/content/behance/captures");
const OUT = resolve(root, "docs/content/behance/modules");
mkdirSync(OUT, { recursive: true });

const media = resolve(root, "out/_next/static/media");
const font = readdirSync(media)
  .filter((f) => f.endsWith(".woff2"))
  .map((f) => resolve(media, f))
  .sort((a, b) => statSync(b).size - statSync(a).size)[0];

const img = (name) => pathToFileURL(resolve(CAP, `${name}.png`)).href;

const css = `
@font-face { font-family: Geist; src: url("${pathToFileURL(font).href}") format("woff2"); font-weight: 100 900; }
* { margin: 0; padding: 0; box-sizing: border-box; }
:root { --abyss:#04140F; --forest:#0A2A22; --pine:#0F3D33; --teal:#13756A; --lagoon:#1FA394; --turq:#7FE0D2; --mist:#EAF4F1; --electric:#2E7BFF; --ink:#0B1F1A; --muted:#4A615B; }
body { font-family: Geist, system-ui, sans-serif; -webkit-font-smoothing: antialiased; width: 1400px; color: var(--ink); }
.m { position: relative; overflow: hidden; padding: 120px 110px; }
.dark { background: var(--forest); color: #fff; }
.abyss { background: var(--abyss); color: #fff; }
.mist { background: var(--mist); }
.white { background: #fff; }
.label { font-size: 15px; letter-spacing: .22em; text-transform: uppercase; font-weight: 500; color: var(--teal); }
.dark .label, .abyss .label { color: var(--turq); }
h1 { font-size: 96px; line-height: .96; letter-spacing: -.04em; font-weight: 600; }
h2 { font-size: 60px; line-height: 1.02; letter-spacing: -.035em; font-weight: 600; margin-top: 22px; max-width: 18ch; }
h3 { font-size: 26px; letter-spacing: -.02em; font-weight: 600; }
p.lede { font-size: 24px; line-height: 1.5; color: var(--muted); margin-top: 26px; max-width: 46ch; }
.dark p.lede, .abyss p.lede { color: rgba(255,255,255,.72); }
p.body { font-size: 18px; line-height: 1.6; color: var(--muted); margin-top: 10px; }
.dark p.body, .abyss p.body { color: rgba(255,255,255,.68); }
.num { font-variant-numeric: tabular-nums; }
.browser { border-radius: 18px; overflow: hidden; background: #fff; box-shadow: 0 40px 100px -30px rgba(4,20,15,.55), 0 0 0 1px rgba(11,31,26,.08); }
.browser .bar { height: 40px; background: #eef2f1; display: flex; align-items: center; gap: 8px; padding: 0 16px; }
.browser .bar i { width: 11px; height: 11px; border-radius: 50%; background: #cfd8d5; display: block; }
.browser .bar span { margin-left: 16px; flex: 1; height: 24px; border-radius: 8px; background: #fff; font-size: 12px; color: #7a8a86; display: flex; align-items: center; padding-left: 12px; }
.browser img, .shot img { display: block; width: 100%; }
.shot { border-radius: 22px; overflow: hidden; box-shadow: 0 30px 80px -30px rgba(4,20,15,.45), 0 0 0 1px rgba(11,31,26,.08); background: #fff; }
.phone { width: 300px; border-radius: 44px; padding: 10px; background: #0c1513; box-shadow: 0 40px 90px -30px rgba(0,0,0,.6), inset 0 0 0 2px #26332f; }
.phone img { display: block; width: 100%; border-radius: 35px; }
.chip { display: inline-flex; align-items: center; gap: 8px; padding: 9px 18px; border-radius: 999px; font-size: 16px; font-weight: 500; border: 1px solid rgba(11,31,26,.14); }
.dark .chip, .abyss .chip { border-color: rgba(255,255,255,.2); color: rgba(255,255,255,.9); }
.dot { width: 34px; height: 34px; border-radius: 50%; background: var(--forest); color: var(--turq); display: grid; place-items: center; font-size: 14px; font-weight: 600; flex-shrink: 0; }
.dark .dot, .abyss .dot { background: var(--turq); color: var(--forest); }
.card { border-radius: 26px; background: #fff; padding: 34px; border: 1px solid rgba(11,31,26,.07); }
.dark .card, .abyss .card { background: rgba(255,255,255,.06); border-color: rgba(255,255,255,.12); }
.glow { position: absolute; border-radius: 50%; filter: blur(90px); pointer-events: none; }
.foot { margin-top: 70px; display: flex; justify-content: space-between; font-size: 14px; color: var(--muted); }
.dark .foot, .abyss .foot { color: rgba(255,255,255,.5); }
.mark { display: inline-flex; align-items: center; gap: 12px; font-weight: 600; letter-spacing: .14em; font-size: 22px; }
.mark small { display: block; font-size: 10px; letter-spacing: .42em; opacity: .7; margin-top: 3px; font-weight: 500; }
`;

const logo = (fill = "#7FE0D2") =>
  `<svg width="38" height="38" viewBox="0 0 32 32"><defs><mask id="lm"><rect width="32" height="32" fill="#fff"/><path d="M3.5 23.5C10 15.5 18.5 11.5 29.5 9.5" stroke="#000" stroke-width="2.6" fill="none" stroke-linecap="round"/></mask></defs><circle cx="16" cy="16" r="12" fill="${fill}" mask="url(#lm)"/></svg>`;
const brand = (fill) => `<span class="mark">${logo(fill)}<span>SOLVANE<small>ENERGY</small></span></span>`;
const browser = (src, url = "solvane.energy") =>
  `<div class="browser"><div class="bar"><i></i><i></i><i></i><span>${url}</span></div><img src="${img(src)}"></div>`;
const phone = (src) => `<div class="phone"><img src="${img(src)}"></div>`;
const disclaimer = "Solvane Energy is a fictional brand · concept by bader.salis · figures illustrative";

const modules = {
  // Cover (Behance cover ratio 808×632, rendered at 2×)
  "00-cover": {
    width: 808,
    html: `<div class="m dark" style="width:808px;height:632px;padding:56px">
      <div class="glow" style="width:420px;height:420px;background:#1FA394;opacity:.35;right:-120px;top:-140px"></div>
      <div class="glow" style="width:300px;height:300px;background:#2E7BFF;opacity:.25;left:-100px;bottom:-120px"></div>
      ${brand()}
      <h1 style="font-size:58px;margin-top:34px;max-width:11ch">Clean energy, made easy to say yes to.</h1>
      <p style="margin-top:18px;font-size:17px;color:rgba(255,255,255,.7)">Website · UX · Solar savings estimator</p>
      <div style="position:absolute;right:-40px;bottom:-60px;width:520px;transform:rotate(-4deg)">${browser("d-home-hero")}</div>
      <div style="position:absolute;right:360px;bottom:-70px;width:150px;transform:rotate(3deg)"><div class="phone" style="width:150px;border-radius:24px;padding:5px"><img src="${img("m-estimator-result")}" style="border-radius:20px"></div></div>
    </div>`,
  },

  "01-intro": {
    html: `<div class="m dark" style="padding-bottom:0">
      <div class="glow" style="width:700px;height:700px;background:#1FA394;opacity:.28;right:-200px;top:-260px"></div>
      ${brand()}
      <h1 style="margin-top:60px;max-width:13ch">A renewable-energy website people can act on.</h1>
      <p class="lede">Solvane Energy is a concept brand from Abidjan selling solar, wind and storage to homes, businesses and communities. I designed and built its bilingual website around one idea: make the decision feel clear before anyone talks to sales.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:36px">
        <span class="chip">Brand identity</span><span class="chip">UX &amp; IA</span><span class="chip">UI design</span><span class="chip">Front-end (Next.js)</span><span class="chip">EN / FR</span>
      </div>
      <div style="margin-top:80px;margin-bottom:-90px">${browser("d-home-hero")}</div>
    </div>`,
  },

  "02-challenge-users": {
    html: `<div class="m mist">
      <p class="label">The challenge</p>
      <h2>Energy sites sell kilowatts. Visitors want answers.</h2>
      <p class="lede">Most solar websites open with technical claims and end with a generic contact form. The three people Solvane needs to convince each arrive with a different question, so the experience has to answer each one fast.</p>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:64px">
        ${[
          ["Homeowner, Abidjan", "“Will it actually pay off, and will it work during outages?”", "Estimator in seconds, battery backup explained, payback shown as a range."],
          ["Facility manager", "“What will it cost us, and who runs it?”", "C&amp;I page with financing options, process steps and real-looking case studies."],
          ["Partner / municipality", "“Can we trust this team with a power plant?”", "Hybrid and utility case studies with challenge, approach and outcomes."],
        ]
          .map(
            ([who, q, a], i) => `<div class="card">
            <div class="dot">0${i + 1}</div>
            <h3 style="margin-top:26px">${who}</h3>
            <p style="font-size:21px;line-height:1.45;margin-top:14px;color:var(--ink)">${q}</p>
            <p class="body" style="margin-top:18px;padding-top:18px;border-top:1px solid rgba(11,31,26,.1)"><b style="color:var(--teal);font-weight:600">UX answer · </b>${a}</p>
          </div>`,
          )
          .join("")}
      </div>
    </div>`,
  },

  "03-journey": {
    html: `<div class="m white">
      <p class="label">Core journey</p>
      <h2>From curiosity to a qualified request in four steps.</h2>
      <p class="lede">Every page ends with the next step. The estimate travels with the visitor, so the quote form arrives already filled in. No retyping, no dead ends.</p>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:22px;margin-top:70px;align-items:start">
        ${[
          ["d-home-hero", "Discover", "Cinematic hero, one clear promise, two actions: quote or estimate."],
          ["d-solution", "Understand", "Solution pages answer who it is for, what is included and how it goes."],
          ["d-estimator", "Estimate", "Live sizing, savings, payback and CO₂ from a monthly bill."],
          ["d-form-prefilled", "Request", "Form pre-filled from the estimate. Demo mode, nothing sent."],
        ]
          .map(
            ([src, t, d], i) => `<div>
            <div class="shot" style="aspect-ratio:4/3"><img src="${img(src)}" style="height:100%;object-fit:cover;object-position:top"></div>
            <div style="display:flex;gap:14px;align-items:center;margin-top:24px"><div class="dot">0${i + 1}</div><h3>${t}</h3>${i < 3 ? '<span style="margin-left:auto;font-size:28px;color:var(--lagoon)">→</span>' : ""}</div>
            <p class="body" style="margin-top:12px">${d}</p>
          </div>`,
          )
          .join("")}
      </div>
    </div>`,
  },

  "04-estimator": {
    html: `<div class="m mist">
      <p class="label">Signature feature · Solar savings estimator</p>
      <h2>Honest numbers, live, with the assumptions on the table.</h2>
      <div style="display:grid;grid-template-columns:1fr 360px;gap:56px;margin-top:64px;align-items:start">
        <div class="shot">${`<img src="${img("d-estimator-industrial")}">`}</div>
        <ol style="list-style:none;display:grid;gap:30px">
          ${[
            ["Location presets", "Côte d’Ivoire yield is sourced (Scientific African, 2026). Other regions are labelled “assumed”."],
            ["Bill or kWh", "People know their bill, not their consumption. Both work, in XOF, EUR or USD."],
            ["A range, not a promise", "Payback is shown ±20 %, with “indicative estimate, not an offer” always visible."],
            ["Open assumptions", "Tariff, cost per kWp, yield and emission factor are editable, with a one-click reset."],
            ["Hand-off", "“Request a detailed quote” carries size and consumption into the form."],
          ]
            .map(
              ([t, d], i) => `<li style="display:flex;gap:16px"><div class="dot">${i + 1}</div><div><h3 style="font-size:21px">${t}</h3><p class="body" style="font-size:16px">${d}</p></div></li>`,
            )
            .join("")}
        </ol>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:56px;align-items:center">
        <div class="shot"><img src="${img("d-estimator-error")}"></div>
        <div><h3>Errors explain, never block silently</h3><p class="body">Invalid input replaces the result with a plain-language message tied to the field (<code>aria-describedby</code>), announced to screen readers through a polite live region.</p></div>
      </div>
    </div>`,
  },

  "05-form": {
    html: `<div class="m white">
      <p class="label">Quote request</p>
      <h2>A form that respects the visitor’s time.</h2>
      <p class="lede">Pre-filled from the estimate, validated inline, honest about being a demo, and calm when it succeeds.</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:64px;align-items:start">
        <div><div class="shot"><img src="${img("d-form-prefilled")}"></div><p class="body" style="margin-top:16px"><b style="color:var(--ink)">Pre-filled.</b> Customer type and consumption arrive from the estimator; only whitelisted values are accepted from the URL.</p></div>
        <div><div class="shot"><img src="${img("d-form-errors")}"></div><p class="body" style="margin-top:16px"><b style="color:var(--ink)">Validation.</b> Summary message receives focus; each field explains its own error. A hidden honeypot filters bots without a CAPTCHA.</p></div>
      </div>
      <div style="display:grid;grid-template-columns:1.1fr .9fr;gap:40px;margin-top:40px;align-items:center">
        <div class="shot" style="background:var(--forest)"><img src="${img("d-form-success")}"></div>
        <div><h3>Success moves focus, not the visitor</h3><p class="body">The confirmation replaces the form in place, receives focus and states plainly that this demo did not send or store anything.</p></div>
      </div>
    </div>`,
  },

  "06-projects": {
    html: `<div class="m dark">
      <div class="glow" style="width:600px;height:600px;background:#1FA394;opacity:.22;left:-200px;top:200px"></div>
      <p class="label">Projects</p>
      <h2>Proof, organised the way buyers think.</h2>
      <p class="lede">Six concept case studies filtered by category. Each one follows the same story: challenge, approach, outcomes, gallery. Every figure is badged “illustrative”.</p>
      <div style="margin-top:64px">${browser("d-projects-filtered", "solvane.energy/en/projects")}</div>
      <div style="display:grid;grid-template-columns:1.25fr .75fr;gap:40px;margin-top:40px;align-items:center">
        ${browser("d-lightbox", "solvane.energy/en/projects/thies-hybrid")}
        <div><h3>Lightbox built on &lt;dialog&gt;</h3><p class="body">Keyboard arrows, swipe, Esc, focus returns to the thumbnail. The filter works without JavaScript too: every card is in the HTML.</p></div>
      </div>
    </div>`,
  },

  "07-mobile": {
    html: `<div class="m mist">
      <p class="label">Mobile first</p>
      <h2>Designed for a phone in Abidjan first.</h2>
      <p class="lede">A dedicated portrait crop for the hero, a full-screen menu with a focus trap, and an estimator whose result card is the first thing you see after the inputs.</p>
      <div style="display:flex;gap:28px;justify-content:center;margin-top:70px">
        ${["m-home-hero", "m-menu", "m-estimator-result", "m-form"].map((s, i) => `<div style="margin-top:${[0, 50, 0, 50][i]}px">${phone(s)}</div>`).join("")}
      </div>
    </div>`,
  },

  "08-design-system": {
    html: `<div class="m white">
      <p class="label">Visual language · “Clear air, quiet power”</p>
      <h2>Deep forest, clean teal, one electric accent.</h2>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-top:60px">
        ${[
          ["Abyss", "#04140F", "#fff"],
          ["Forest", "#0A2A22", "#fff"],
          ["Teal", "#13756A", "#fff"],
          ["Turquoise", "#7FE0D2", "#0B1F1A"],
          ["Electric", "#2E7BFF", "#fff"],
          ["Pine", "#0F3D33", "#fff"],
          ["Lagoon", "#1FA394", "#fff"],
          ["Mist", "#EAF4F1", "#0B1F1A"],
          ["Ink", "#0B1F1A", "#fff"],
          ["Ink muted", "#4A615B", "#fff"],
        ]
          .map(
            ([n, h, c]) => `<div style="background:${h};color:${c};border-radius:20px;height:150px;padding:20px;display:flex;flex-direction:column;justify-content:space-between;${h === "#EAF4F1" ? "border:1px solid rgba(11,31,26,.08)" : ""}"><b style="font-weight:600;font-size:17px">${n}</b><span class="num" style="font-size:14px;opacity:.75">${h}</span></div>`,
          )
          .join("")}
      </div>
      <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:40px;margin-top:60px">
        <div class="card" style="background:var(--mist);border:0">
          <p class="label">Geist · SemiBold / Regular</p>
          <p style="font-size:72px;line-height:.98;letter-spacing:-.035em;font-weight:600;margin-top:24px">Clean energy, engineered for open skies.</p>
          <p style="font-size:20px;line-height:1.6;color:var(--muted);margin-top:24px">Fluid display type (clamp by width <i>and</i> height), tabular numbers for every figure, tracked labels.</p>
        </div>
        <div class="card" style="background:var(--forest);color:#fff;border:0;display:flex;flex-direction:column;gap:24px;justify-content:center">
          <div style="display:inline-flex;align-items:center;gap:12px;background:#fff;color:var(--ink);border-radius:999px;padding:6px 6px 6px 24px;font-weight:500;width:max-content">Get a quote<span style="width:38px;height:38px;border-radius:50%;background:var(--electric);display:grid;place-items:center;color:#fff">↗</span></div>
          <div style="display:inline-flex;align-items:center;border-radius:999px;padding:12px 24px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);width:max-content">Estimate your savings</div>
          <div style="border-radius:22px;padding:22px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16)">
            <span style="font-size:12px;letter-spacing:.2em;color:var(--turq)">IMPACT</span>
            <p class="num" style="font-size:44px;font-weight:600;margin-top:8px">48 <span style="font-size:20px;color:var(--turq)">MWp</span></p>
            <span style="display:inline-flex;gap:6px;align-items:center;font-size:11px;letter-spacing:.08em;text-transform:uppercase;padding:5px 10px;border-radius:999px;background:rgba(255,255,255,.1);color:var(--turq);margin-top:10px">● Illustrative concept figure</span>
          </div>
        </div>
      </div>
      <p class="body" style="margin-top:28px;font-size:15px">Specimen rendered from the production design tokens (Tailwind 4 <code>@theme</code>). Mark: a sun disc cut by one swept wind vane.</p>
    </div>`,
  },

  "09-bilingual": {
    html: `<div class="m abyss">
      <p class="label">English · Français</p>
      <h2>Bilingual from the first line of code.</h2>
      <p class="lede">Typed dictionaries guarantee every string exists in both languages. The switch keeps you on the same page, and each locale has its own <code>lang</code>, canonical and hreflang.</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:64px">
        ${browser("d-home-hero", "solvane.energy/en")}
        ${browser("d-home-hero-fr", "solvane.energy/fr")}
      </div>
    </div>`,
  },

  "10-quality": {
    html: `<div class="m mist">
      <p class="label">Built to ship</p>
      <h2>Fast, accessible and private by default.</h2>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:60px">
        ${[
          ["100", "Lighthouse accessibility, every page tested"],
          ["91–100", "Lighthouse performance (mobile to desktop)"],
          ["0", "serious or critical axe issues · WCAG 2.2 AA"],
          ["0", "cookies, trackers or third-party requests"],
          ["123", "automated tests: 22 unit and 101 end-to-end"],
          ["~150 KB", "JavaScript (gzip). Motion is pure CSS"],
        ]
          .map(
            ([v, t]) => `<div class="card"><p class="num" style="font-size:64px;font-weight:600;letter-spacing:-.03em;color:var(--forest)">${v}</p><p class="body" style="font-size:17px">${t}</p></div>`,
          )
          .join("")}
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:40px">
        ${[
          ["Reduced motion", "Parallax, reveals and count-ups switch off; content never depends on animation."],
          ["Works without JS", "Static HTML first: filters, FAQs and content render before hydration."],
          ["SEO-ready", "Canonical, hreflang, Open Graph and sitemap. Noindex while it’s a concept."],
          ["No cookie banner", "Nothing to consent to. The privacy notice says exactly that."],
        ]
          .map(([t, d]) => `<div><h3 style="font-size:20px">${t}</h3><p class="body" style="font-size:16px">${d}</p></div>`)
          .join("")}
      </div>
    </div>`,
  },

  "11-full-page": {
    html: `<div class="m dark" style="padding-bottom:110px">
      <p class="label">The home page, top to bottom</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:50px;align-items:start">
        ${browser("d-home-full")}
        ${browser("d-case-study-full", "solvane.energy/en/projects/thies-hybrid")}
      </div>
    </div>`,
  },

  "12-credits": {
    html: `<div class="m abyss" style="text-align:center;padding:140px 110px">
      <div class="glow" style="width:600px;height:600px;background:#1FA394;opacity:.25;left:400px;top:-300px"></div>
      ${brand()}
      <h2 style="margin:40px auto 0;max-width:20ch">Designed &amp; built by bader.salis</h2>
      <p class="lede" style="margin:24px auto 0">Brand, UX, UI and front-end development. Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Playwright.</p>
      <div style="display:flex;gap:12px;justify-content:center;margin-top:40px"><span class="chip">Available for new projects</span><span class="chip">behance.net/theawesomebss</span></div>
      <p style="margin-top:70px;font-size:14px;color:rgba(255,255,255,.45)">${disclaimer}. Photography: Unsplash (Unsplash License).</p>
    </div>`,
  },

  // Instagram carousel (4:5, 1080×1350)
  "ig-1": { width: 1080, html: `<div class="m dark" style="width:1080px;height:1350px;padding:90px">
      <div class="glow" style="width:600px;height:600px;background:#1FA394;opacity:.3;right:-200px;top:-200px"></div>
      ${brand()}
      <h1 style="font-size:104px;margin-top:70px;max-width:9ch">Clean energy, made easy to say yes to.</h1>
      <p style="font-size:30px;margin-top:30px;color:rgba(255,255,255,.7)">A website concept · swipe →</p>
      <div style="position:absolute;left:90px;right:-120px;bottom:-80px">${browser("d-home-hero")}</div></div>` },
  "ig-2": { width: 1080, html: `<div class="m mist" style="width:1080px;height:1350px;padding:90px">
      <p class="label" style="font-size:20px">The problem</p>
      <h2 style="font-size:84px;max-width:11ch">Energy sites sell kilowatts. People want answers.</h2>
      <div style="display:grid;gap:22px;margin-top:70px">
        ${["“Will it pay off?”", "“Who runs it?”", "“Can I trust this team?”"].map((q, i) => `<div class="card" style="display:flex;gap:24px;align-items:center;padding:30px 36px"><div class="dot" style="width:52px;height:52px;font-size:20px">0${i + 1}</div><p style="font-size:40px;font-weight:600;letter-spacing:-.02em">${q}</p></div>`).join("")}
      </div></div>` },
  "ig-3": { width: 1080, html: `<div class="m dark" style="width:1080px;height:1350px;padding:90px 90px 0">
      <p class="label" style="font-size:20px">Signature feature</p>
      <h2 style="font-size:84px;max-width:12ch">A solar estimator that shows its maths.</h2>
      <div style="display:flex;gap:40px;margin-top:70px;justify-content:center">${phone("m-estimator-inputs").replace('width: 300px', '')}${phone("m-estimator-result")}</div></div>` },
  "ig-4": { width: 1080, html: `<div class="m white" style="width:1080px;height:1350px;padding:90px">
      <p class="label" style="font-size:20px">No retyping</p>
      <h2 style="font-size:84px;max-width:12ch">Your estimate fills in the quote form.</h2>
      <div class="shot" style="margin-top:70px"><img src="${img("d-form-prefilled")}"></div></div>` },
  "ig-5": { width: 1080, html: `<div class="m abyss" style="width:1080px;height:1350px;padding:90px;display:flex;flex-direction:column;justify-content:center">
      ${brand()}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:70px">
        ${[["100", "Lighthouse accessibility"], ["0", "cookies or trackers"], ["EN·FR", "bilingual"], ["123", "automated tests"]].map(([v, t]) => `<div class="card"><p class="num" style="font-size:76px;font-weight:600;color:var(--turq)">${v}</p><p class="body" style="font-size:24px">${t}</p></div>`).join("")}
      </div>
      <h2 style="font-size:64px;margin-top:80px">Designed &amp; built by bader.salis</h2>
      <p style="font-size:24px;margin-top:20px;color:rgba(255,255,255,.55)">Fictional brand · concept project · figures illustrative</p></div>` },
};

const TMP = resolve(OUT, "../.build");
mkdirSync(TMP, { recursive: true });
const browserApp = await chromium.launch();
for (const [name, mod] of Object.entries(modules)) {
  const width = mod.width ?? 1400;
  const page = await browserApp.newPage({ viewport: { width, height: 200 }, deviceScaleFactor: 2 });
  const file = resolve(TMP, `${name}.html`);
  writeFileSync(file, `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body style="width:${width}px">${mod.html}</body></html>`);
  await page.goto(pathToFileURL(file).href, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot({ fullPage: true, type: "png" });
  const dest = name.startsWith("ig-") ? resolve(root, "docs/content/instagram") : OUT;
  mkdirSync(dest, { recursive: true });
  await sharp(png).jpeg({ quality: 88, mozjpeg: true }).toFile(`${dest}/${name}.jpg`);
  await page.close();
  console.log("rendered", name);
}
await browserApp.close();
rmSync(TMP, { recursive: true, force: true });
