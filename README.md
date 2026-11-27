# Solvane Energy — concept website

A premium, bilingual (EN/FR) website for **Solvane Energy**, a fictional renewable-energy brand from Abidjan, Côte d'Ivoire. Designed and built by **bader.salis** as a portfolio case study.

> Solvane Energy is a fictional brand. Projects, testimonials and figures on the site are illustrative.

## Features

- Cinematic home page: parallax hero, solutions, how it works, animated impact stats, featured projects, estimator teaser, testimonials
- 4 solution pages and 6 case studies with filtering, a gallery and an accessible lightbox
- **Solar savings estimator**: live sizing, savings, payback range and CO₂, with editable, labelled assumptions
- Quote form with validation, a honeypot and pre-fill from the estimator (a demo adapter: nothing is sent)
- EN/FR with a same-page language switch, mobile menu with focus trap, reduced-motion support
- SEO-ready (canonical, hreflang, Open Graph, sitemap, robots), noindex by default
- No cookies, trackers or third-party requests

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript · Tailwind CSS 4 · Vitest · Playwright + axe · sharp

## Run locally

```bash
npm install
npm run dev            # http://localhost:3000 → /en/
npm run build          # static export to out/
npm run serve          # serve out/ on http://localhost:4173
```

## Quality

```bash
npm run lint
npm run typecheck      # after a build
npm test               # unit tests (estimator, quote form)
npm run e2e            # Playwright journeys, axe, privacy (after a build)
```

Results: `docs/test-plan.md` · Lighthouse and SEO: `docs/production-readiness.md`.

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` builds and deploys on every push to `main`.

1. Push to GitHub.
2. Settings → Pages → Source: **GitHub Actions**.
3. The site is served at `https://<user>.github.io/<repo>/`.

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_BASE_PATH` | `/<repo>` (set by the workflow) | path prefix for project sites; empty for a custom domain |
| `NEXT_PUBLIC_SITE_URL` | `https://<user>.github.io/<repo>` | absolute URLs for canonical, sitemap, OG |
| `NEXT_PUBLIC_SITE_INDEXABLE` | `false` | set `true` to allow search engines |

## Project structure

```
src/app/[lang]/        pages (home, solutions, projects, estimator, contact, about, privacy)
src/app/(redirect)/    root → /en or /fr
src/components/        layout, home sections, projects, estimator, contact, ui
src/content/           solutions and projects (bilingual data)
src/i18n/              dictionaries (en, fr)
src/lib/               estimator maths, quote logic, SEO helpers
scripts/               image processing, OG image, captures, local server
docs/                  brief, requirements, design, architecture, QA, readiness
```

## Credits

Photography from [Unsplash](https://unsplash.com) under the Unsplash License. See `docs/brand/asset-register.csv`. Typeface: Geist (SIL OFL).

Côte d'Ivoire solar yield (4.58 kWh/kWp/day) from *Scientific African* (2026); other estimator defaults are labelled assumptions.
