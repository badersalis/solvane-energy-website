# Production readiness — Solvane Energy

Checked 2026-11-27 on the production static export, using the `production-readiness` skill (freelancer-lab).

## 1. Inventory

| Item | Finding |
|---|---|
| Pages | 39 static HTML pages (2 locales × home, solutions + 4, projects + 6, estimator, contact, about, privacy) + root redirect + global 404 |
| Cookies | none (Playwright: `context.cookies()` empty on 14 pages × 2 viewports) |
| localStorage / sessionStorage | none |
| Third-party requests | none (fonts self-hosted by next/font, images local) |
| Forms | quote form = demo adapter, sends nothing (D-007) |
| Index decision | **noindex** by default — fictional brand (D-010). Switch with `NEXT_PUBLIC_SITE_INDEXABLE=true` |

## 2. Sitemap and robots

| Item | Status |
|---|---|
| `src/app/sitemap.ts` | ✅ every localised page with hreflang alternates (+ x-default), absolute URLs from `NEXT_PUBLIC_SITE_URL`. Emits an empty `<urlset>` while noindex |
| `src/app/robots.ts` | ✅ noindex: `Disallow: /`; indexable: `Allow: /` + `Sitemap:` |
| GitHub Pages project-site caveat | robots.txt is served at `/<repo>/robots.txt`, which crawlers ignore; the per-page `<meta name="robots" content="noindex, nofollow">` carries the directive. On a custom domain both work |

## 3. On-page SEO

| Check | Status |
|---|---|
| Unique `<title>` and meta description per page | ✅ |
| Canonical (absolute) | ✅ asserted in e2e |
| hreflang en/fr + x-default | ✅ asserted in e2e |
| Open Graph + Twitter card, `og.jpg` 1200×630 | ✅ (`scripts/make-og.mjs`) |
| Exactly one `<h1>` per page | ✅ asserted in e2e |
| `<html lang>` per locale | ✅ |
| Favicon (SVG) + apple-touch-icon | ✅ |
| 404 page | ✅ bilingual `global-not-found`, HTTP 404, noindex |
| Structured data | **none, deliberately**: no LocalBusiness/Organization/Review markup for a fictional company (truthful JSON-LD only) |
| Lighthouse SEO | 69 because of `is-crawlable` only, which is the intended noindex. All other SEO audits pass |

## 4. Performance (Lighthouse 12, local server with gzip)

| Page | Mobile perf | Desktop perf | A11y | Best practices | LCP mobile (sim.) | CLS | TBT | JS (gz) |
|---|---|---|---|---|---|---|---|---|
| Home | 93 | 100 | 100 | 100 | 3.2 s | 0 | 40 ms | 147 KB |
| Estimator | 91 | 99 | 100 | 100 | 3.3 s | 0 | 120 ms | 144 KB |
| Case study (Thiès) | 95 | 100 | 100 | 100 | 2.9 s | 0 | 60 ms | 144 KB |
| Contact | 97 | 100 | 100 | 100 | 2.6 s | 0 | 70 ms | 143 KB |

Reports: `docs/qa/lighthouse/*.report.html` and `.json`.

Budgets: performance ≥ 85 ✅ · CLS < 0.1 ✅ · JS ≤ 200 KB ✅ · hero ≤ 250 KB ✅ (62 KB AVIF portrait, 57 KB AVIF 1920) · LCP < 2.5 s ⚠️ simulated mobile 2.6–3.3 s; observed 0.43 s. Accepted for a showcase; next step if needed: drop the hero image preload priority on mobile or inline critical CSS.

Optimisations applied: AVIF/WebP/JPG responsive images (640/1280/1920), lazy loading below the fold, self-hosted Geist (latin subset only), CSS-only motion, no animation libraries (motion and lenis removed), reduced-motion honoured.

## 5. Cookie consent

Decision tree result: **no banner needed** (D-011). The site sets no cookies, uses no storage, loads no analytics, ads, embeds or third-party fonts. If analytics are ever added, use a consent manager with equal Accept/Reject, nothing loaded before consent, and update the privacy notice.

## 6. Privacy policy

`/en/privacy/` and `/fr/privacy/`: concept-site variant of the template. It states that the brand is fictional, nothing is collected, there are no cookies or trackers, hosting logs are kept by the host, and fonts and images are first-party. Linked from every footer and the form consent label.

## 7. Go-live checklist (for the freelancer, D-006)

- [ ] Rename the repo to `solvane-energy-website` (optional, recommended) — the workflow picks up the new name automatically.
- [ ] Push `main` to `origin`.
- [ ] Settings → Pages → Source: **GitHub Actions**.
- [ ] Wait for the "Deploy to GitHub Pages" workflow (lint, typecheck, unit tests, build).
- [ ] Open `https://badersalis.github.io/<repo>/` → redirects to `/en/` or `/fr/`.
- [ ] Smoke test: estimator → quote → demo success; projects filter + lightbox; language switch; 404.
- [ ] Keep `NEXT_PUBLIC_SITE_INDEXABLE: "false"` unless you decide the concept should be indexed.
- [ ] Optional custom domain: clear `NEXT_PUBLIC_BASE_PATH`, set `NEXT_PUBLIC_SITE_URL` to the domain.
