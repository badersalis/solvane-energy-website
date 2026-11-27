# Project Brief — Solvane Energy (website)

> Working folder: `D:\sunrock-energy-website`. **"SunRock" is not used anywhere in the product, repo or showcase** (see D-002).

---

# LAUNCH BRIEF

**Status:** GO approved 2026-11-27 · **Prepared:** 2026-11-27 · **Owner:** bader.salis

## 1. Summary
Solvane Energy is a **fictional** renewable-energy brand, based in Abidjan (Côte d'Ivoire) and positioned internationally (Africa, Europe, worldwide). It sells solar and hybrid wind/solar installations. bader.salis creates it as a **self-initiated portfolio showcase**: an original wordmark and visual identity, a design system built directly in code (no Figma, D-005), an immersive, bilingual (EN default / FR) marketing website built as a Next.js static export, and a **Behance project whose graphics explain the product and the user experience behind it**. The site is cinematic: a full-bleed landscape video hero, frosted-glass navigation, floating glass cards, parallax, reveal animations and page transitions. It aims to turn homeowners, commercial property owners, businesses and international partners into quote requests. Every project, testimonial, statistic and impact figure is **illustrative concept content and is labelled as such on the site**.

## 2. Users (personas are assumptions, not research)
- **Primary:** homeowners and commercial property owners deciding whether to go solar. They want trust, clarity and a rough idea of the savings.
- **Secondary:** businesses and industrial sites (energy cost, ESG), and international partners or investors (credibility, scale, project track record).
- **Real audience of the showcase:** prospective clients of bader.salis, who judge design, motion, front-end craft and branding.

## 3. Must-have features (v1)
1. **Immersive homepage**: cinematic full-screen hero (video loop of wind turbines and solar farms in landscape, with a poster fallback), strong CTAs, frosted-glass nav and floating glass info cards.
2. **Solutions & services**: index plus 4 solution pages: Residential solar · Commercial & Industrial · Solar farms & hybrid wind-solar · Storage & energy management.
3. **Projects portfolio**: filterable index plus 6 fictional case studies with galleries (lightbox) and a structured narrative (context, solution, illustrative outcomes).
4. **Interactive solar savings estimator**: inputs → indicative system size, annual production, savings, CO₂ avoided. All assumptions are visible and editable, the result is labelled "indicative", and a CTA hands the inputs to the quote form.
5. **Quote request / contact form** with validation, consent and a privacy notice. **No backend in v1** (D-007): submissions go to a polished demo flow behind a submission adapter, so a real backend (e.g. Supabase) can be plugged in later by configuration.
6. **Responsive, mobile-first navigation and layout** from 360 px to 1920 px+, with a full-screen mobile menu.
7. **Animated statistics & sustainability impact section**: count-up figures and impact visuals, visibly labelled "Illustrative concept figures".

Also in v1 (small, needed for credibility): a short About page, Privacy notice page, 404, EN/FR language switch, and a footer disclaimer.

## 4. Out of scope for v1
User accounts, admin dashboard or CMS, AI features, blog/news, live chat, payments, email notifications or a CRM, real lead handling, analytics/tracking, any language other than EN/FR, any paid asset or service.

## 5. Acceptance criteria (testable)
**Content & honesty**
- AC-01: The footer on every page reads (EN/FR): "Solvane Energy is a fictional brand — a design & development concept by bader.salis. Projects, testimonials and figures are illustrative." and links to bader.salis's portfolio.
- AC-02: Every statistic, impact figure, testimonial and project result carries a visible "Illustrative" label. No real company names, logos, certifications, people or contact details appear. Contact details use reserved placeholders (`hello@solvane.example`, `+225 00 00 00 00 00`).
- AC-03: Nothing from the reference screenshot's copy, figures or layout is reproduced verbatim (checked at design QA against the inspiration board).

**Features**
- AC-04: Hero shows a muted, autoplaying, looping video on capable devices. With `prefers-reduced-motion`, Save-Data or a failed video, it shows a static poster with no layout shift.
- AC-05: The estimator updates results live as inputs change. Each assumption (irradiance, tariff, system cost, performance ratio, grid CO₂ factor) is shown with its source or "assumption" label and can be edited. "Get a precise quote" opens the form with the estimator values pre-filled.
- AC-06: The form validates required fields (name, email, customer type, country, consent) with accessible inline errors, rejects honeypot submissions, and shows success and error states. Nothing leaves the browser: the success state is clearly marked "Demo — no data was sent", and a test confirms no network request is made on submit.
- AC-07: Projects index filters by category without reload. Each case study has a gallery with a keyboard-operable lightbox.
- AC-08: EN is the default (`/en`, root redirects). Every page has a FR equivalent at `/fr`. The language switch keeps the current page, and `hreflang` tags are present.
- AC-09: Statistics count up once when they scroll into view, and render final values immediately under reduced motion.

**Quality**
- AC-10: Layout is correct at 360, 390, 768, 1024, 1440 and 1920 px widths (Playwright screenshots).
- AC-11: WCAG 2.2 AA. Text on glass and video meets 4.5:1 contrast (a scrim guarantees it), full keyboard navigation, visible focus, axe shows 0 serious/critical issues, and Lighthouse accessibility ≥ 95.
- AC-12: Lighthouse on the production build at mobile settings: performance ≥ 85, LCP < 2.5 s, CLS < 0.1, initial JS ≤ 200 KB gzipped, hero video ≤ 4 MB.
- AC-13: `lint`, `tsc --noEmit`, Vitest (estimator maths, form validation) and Playwright e2e all pass locally (a CI workflow file is included for when bader.salis pushes the repo).
- AC-16: The Behance package explains the product and its UX: problem and users, user journeys, information architecture, key flows (estimator → quote, project discovery), interaction and motion decisions, responsive and accessibility decisions, and the visual system. Every UI image is a real capture of the built site, never a mock-up of something that doesn't exist.
- AC-14: No secrets in the repo or the bundle (secret scan passes). There are no backend keys at all in v1.
- AC-15: Every image, video and font has a licence entry in `docs/brand/asset-register.csv` (free licences only).

## 6. Stack & integrations
| Area | Choice |
|---|---|
| Design | **No Figma** (D-005). Visual direction doc and design tokens (light and dark section modes) → built straight into code. UX artefacts (journeys, IA, flows) as written docs, then drawn as Behance graphics |
| Behance graphics | HTML/CSS compositions rendered to PNG/GIF/MP4 with Playwright at Behance module widths (1400 px), built from real captures of the site. Output: `docs/content/behance/` |
| Frontend | Next.js (App Router) **static export**, TypeScript, Tailwind CSS. Static `/[locale]` routes for EN/FR |
| Motion | CSS scroll-driven animations and View Transitions first. Motion (Framer Motion) for reveals and page transitions, Lenis for smooth scroll. Everything respects reduced motion; effects are lazy-loaded with a server-rendered poster |
| Media | Free-licence photography and video (Unsplash, Pexels, Mixkit/Coverr), recorded in the asset register. Responsive AVIF/WebP generated at build time. Open-licence fonts (OFL) |
| Backend | **None in v1** (D-007). Demo submission adapter; `docs/architecture/` notes how to connect a backend later (e.g. Supabase table with insert-only RLS). No Supabase project is created or touched |
| Repo | **Local git only** in `D:\sunrock-energy-website`. **The studio never creates a GitHub repo and never pushes** (D-006). bader.salis handles pushing and publishing. Remote provided: https://github.com/badersalis/sunrock-energy-website.git (public, empty). The studio adds it as `origin` locally but never pushes. Recommended: rename it to `solvane-energy-website` on GitHub before the first push, so the public repo doesn't carry a real company's name |
| Hosting | GitHub Pages-ready static export plus a deploy workflow file and README instructions. Deploying is done by bader.salis |
| AI / local Llama | **Not used** (no AI in v1). The AI deployment note doesn't apply. A hosted model later would be a paid change needing approval |
| Quality | ESLint, `tsc`, Vitest, Playwright (+ axe), Lighthouse, all run locally on the production build |

## 7. Checkpoints (the autopilot stops at both)
- **Checkpoint 1, after design direction:** you review the visual direction (wordmark, palette, type, motion principles) and a **coded homepage hero** running locally before the rest of the build.
- **Checkpoint 2, before public showcase:** you review the finished site (local production build) and the Behance graphics and copy, plus the other platform drafts. You push to GitHub, deploy and post yourself.

Resulting phase order: 0 → 1 → 2 → **CP1** → 4 → 5 (local only) → 6 → 7 → 9 → 10 (Behance first) → **CP2** → 11. Phase 3 (Figma) is dropped and phase 8 (deploy) is yours.

## 8. Showcase
- Platforms, in priority order: **Behance → LinkedIn → Instagram → TikTok** (drafts only).
- **Behance focus:** explain the product and the user experience behind it. A sequence of graphics with short copy: hero/cover → the problem and who it's for → user journeys and IA → key flows (estimator → quote, project discovery, mobile nav) → interaction and motion decisions → responsive and accessibility → visual system (wordmark, palette, type, glass components) → outcomes (what was built; no invented metrics) → credit and CTA.
- Credit line: **"Designed & built by bader.salis"**. Role line: Product Designer & Full-stack Product Engineer.
- CTA: the freelancer email from the freelancer-lab profile (kept out of this public repo). Portfolio: behance.net/theawesomebss.
- Framing: "a concept brand I designed and built". Never presented as a real company or client.
- Restrictions: no real client identities or personal contact details, no fabricated real-world claims, no presenting illustrative figures as achievements, and no mention of or resemblance to Sunrock or any other real solar brand.

## 9. What GO authorizes (exact list)
1. Create the wordmark and visual identity in code (SVG and design tokens).
2. Search for and download **free-licence** photos, videos and OFL fonts, and record each licence in the asset register.
3. Initialize a **local** git repo in `D:\sunrock-energy-website` and commit locally, scaffold the Next.js app, and install open-source npm packages (incl. Playwright browsers).
4. Write (but don't run anywhere remote) a GitHub Actions CI/deploy workflow and push-and-deploy instructions for you.
5. Build the demo submission adapter. **No Supabase or other backend is created or touched.**
6. Run local builds, the dev server, tests, Playwright and Lighthouse, and capture screenshots and recordings of the local production build.
7. Produce the **Behance graphics** (rendered PNG/GIF/MP4 compositions from real captures) and copy, plus LinkedIn, Instagram and TikTok drafts, as local files in `docs/content/`.
8. Delegate bounded work to the studio's specialist agents.

**Never done by the studio:** creating a GitHub repo, pushing, enabling Pages, deploying, uploading to Behance or posting. Those are yours.

**Hard gates that always apply:** anything paid (assets, plans, APIs, music); publishing or posting anything; changing scope after GO; deleting or modifying any existing repo or Supabase project; adding a backend; creating or handling credentials; intrusive security testing; accepting a high/critical residual risk.

## 10. Pre-flight (2026-11-27)
| Check | Result | Fix outstanding | Blocks |
|---|---|---|---|
| GitHub | ❌ `GH_TOKEN` env var is invalid (401); no `gh` login | Not needed by the studio (D-006). Fix it before you push: remove `GH_TOKEN`, then `gh auth login` | none |
| Figma | ✅ "awesome bss", Full seat, starter teams | Not used (D-005) | none |
| Supabase | ✅ org "roleback"; **2/2 free projects used** (`roleback`, `ruelook`) | Not used in v1 (D-007) | none |
| Ollama | ❌ not reachable | Not needed (no AI in v1) | none |
| Node / npm | ✅ v24.11.1 / 11.6.2 | none | none |
| Playwright | not installed yet | installed during the build | none |

---

# Background brief

## Overview
- Project name: Solvane Energy (website). Working folder name only: sunrock-energy-website
- Client/company: none. Self-initiated showcase, fictional brand
- Industry: renewable energy (solar, hybrid wind-solar, storage)
- Geography: fictional HQ in Abidjan, Côte d'Ivoire; international positioning (Africa, Europe, worldwide)
- Stage: concept / portfolio piece

## Problem and users
- Problem: a renewable-energy company needs a premium, trustworthy digital presence that communicates expertise, sustainability, innovation and reliability, and converts visitors into quote requests.
- Users: see §2.
- Evidence: none (fictional). All market and user statements are assumptions.

## Business goals (showcase)
- Demonstrate advanced front-end development, UI/UX, motion, responsive design and branding to win freelance clients.
- Success signals: the acceptance criteria pass, and the showcase drafts are approved at checkpoint 2.

## Brand inputs
None. An original wordmark and identity get created (see `docs/brand/brand-inputs.md`).

## Risk and constraints
- **Name/brand confusion (resolved):** the reference screenshot shows "SUNROCK", the name of a real European solar developer. The brand was renamed to Solvane Energy (D-002). The screenshot is used for principles only.
- Personal data: the form design collects name, email and phone. Demo data only. Before any real collection: a privacy notice under Côte d'Ivoire's personal-data law (Law 2013-450, ARTCI) and GDPR for EU visitors, plus rate limiting/captcha (no server on Pages). Flagged, not legal advice.
- Estimator: must not read as financial advice. Indicative, with assumptions shown.
- Hosting: no server runtime, and no backend in v1, so the form is demo-only.

## Evidence status
See `docs/assumptions-and-unknowns.md`.
