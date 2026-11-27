# Test plan and results — Solvane Energy

Run date: 2026-11-27 · Build: static export (`npm run build`) served by `scripts/serve.mjs` (gzip, like GitHub Pages).

## How to run

| Suite | Command | Needs |
|---|---|---|
| Lint | `npm run lint` | — |
| Types | `npm run typecheck` | a prior `npm run build` (generates route types) |
| Unit (Vitest) | `npm test` | — |
| End-to-end + a11y + privacy (Playwright) | `npm run build && npm run e2e` | Chromium (`npx playwright install chromium`) |
| Visual captures | `node scripts/capture-pages.mjs http://localhost:4173 docs/qa/captures` | server running |
| Lighthouse | see `docs/production-readiness.md` | Chrome/Chromium |

## Results

| Suite | Result |
|---|---|
| ESLint | ✅ 0 problems |
| TypeScript | ✅ 0 errors |
| Vitest | ✅ 22/22 (estimator maths, validation, quote validation, safe pre-fill parsing, demo adapter makes no network call) |
| Playwright | ✅ 101 passed, 1 skipped by design (mobile-menu test on the desktop project) — desktop 1440×900 + Pixel 7 |
| Base-path build (`/sunrock-energy-website`) | ✅ root redirect, navigation, canonical/OG absolute URLs, favicon, 404, zero 4xx |
| npm audit | ✅ 0 vulnerabilities (prod and dev) |
| Secret scan (tracked files) | ✅ none found |

## Acceptance criteria coverage (Launch Brief AC-01…AC-16)

| AC | Covered by |
|---|---|
| Immersive home: hero, solutions, how it works, impact, projects, estimator teaser, testimonials, CTA | visual captures; `quality.spec` (a11y, SEO) on `/en/`, `/fr/` |
| Fictional content clearly labelled (AC-02) | `quality.spec` asserts the footer disclaimer on every page; "Illustrative" badges on stats, testimonials, project figures |
| Solutions index + 4 detail pages | `quality.spec` pages list; build output (8 detail pages) |
| Projects: filter, 6 case studies, gallery + lightbox | `journeys.spec` "projects filter and lightbox" (filter counts, keyboard arrows, Esc, focus return) |
| Estimator: live result, validation, assumptions, disclaimer, hand-off to quote | `estimator.test.ts`; `journeys.spec` J1 |
| Quote form: validation, honeypot, pre-fill, demo submit | `quote.test.ts`; `journeys.spec` J1, validation, unsafe pre-fill (no dialog, nothing pre-filled) |
| Mobile navigation: focus trap, Esc, focus return | `journeys.spec` mobile menu |
| EN/FR with language switch on the same page | `journeys.spec` language switch; `<html lang>` asserted |
| Accessibility WCAG 2.2 AA (automated) | axe: 0 serious/critical on 14 pages × 2 viewports |
| No trackers, cookies or third-party requests | `quality.spec` privacy test on 14 pages × 2 viewports |
| Responsive 360–1440 | no horizontal overflow at 360/390/768/1024 on 10 pages; captures at 390 and 1440 |
| 404 | `journeys.spec` bilingual global 404 returns 404 |

## Issues found and fixed during QA

| Issue | Fix |
|---|---|
| Project filter hid every card (CSS specificity: `:not()` outweighed the show rule) | Rules now hide only non-matching cards |
| Lagoon text on white (2.9:1) and teal-on-teal badge text failed contrast | Switched to teal `#13756A` / pine `#0F3D33` |
| Footer portfolio link distinguishable by colour only | Always underlined |
| RSC prefetch files 404 on Windows builds (Next 16 export names files with a `/` regex) | `scripts/fix-segments.mjs` post-build (no-op on Linux CI) |
| Large featured card stretched with empty space; teaser savings/payback overlapped | Card image fills the row; teaser re-laid out |
| White logo unreadable over light sections after scroll | Condensed header gets a solid forest bar |

## Known issues / limitations

- Simulated mobile LCP (Lighthouse slow-4G) is 2.6–3.3 s on some pages against a 2.5 s target; observed LCP is ~0.4 s. The hero image and font share the simulated bandwidth.
- Manual screen-reader pass (NVDA/VoiceOver) not performed; automated axe only.
- Clickjacking headers (`frame-ancestors`) cannot be set on GitHub Pages (threat model T5, accepted).
