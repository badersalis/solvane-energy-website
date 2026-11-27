# Pipeline Status — Solvane Energy

Maintained by `project-autopilot`. Resume any time with "resume autopilot".

## Links
- Figma file: not used (D-005)
- Repository: local git (`main`, commit 43b2999) in `D:\sunrock-energy-website`, remote `origin` = https://github.com/badersalis/sunrock-energy-website.git (public, empty on 2026-11-27). The studio never pushes; bader.salis does (D-006). Recommended: rename the GitHub repo to `solvane-energy-website` before the first push (D-002)
- Live app: deployed by bader.salis (static export is Pages-ready)
- Supabase project: none in v1, demo submission adapter (D-007)
- Deliverables: docs/deliverables/README.md
- Showcase: docs/content/ (Behance graphics in docs/content/behance/)

## GO
- Approved on: **2026-11-27** ("go ahead") · Scope: Launch Brief in docs/project-brief.md · Checkpoints: **after design direction (coded hero) + before showcase**

## Pre-flight
| Date | GitHub | Figma | Supabase | Ollama | Node |
|---|---|---|---|---|---|
| 2026-11-27 | ❌ invalid `GH_TOKEN` (not needed by the studio, D-006) | ✅ (not used, D-005) | ✅ (not used, D-007) | ❌ (not needed: no AI) | ✅ v24.11.1 / npm 11.6.2 |

## Phases
Execution order: 0 → 1 → 2 → **CP1** → 4 → 5 (local) → 6 → 7 → 9 → 10 → **CP2** → 11

| # | Phase | Status | Evidence | Updated |
|---|---|---|---|---|
| 0 | Intake + GO | **done** | docs/project-brief.md | 2026-11-27 |
| 1 | Requirements + UX (journeys, IA, flows) | done | docs/requirements.md (F1–F7 user stories + ACs), docs/design/ux-spec.md (IA, 3 journeys, flows) | 2026-11-27 |
| 2 | Design direction (name clearance, identity, tokens, assets, coded hero) | done | docs/design/visual-direction.md; wordmark src/components/brand/Logo.tsx; hero built (build ✅, tsc ✅, lint ✅); captures docs/design/cp1/*.png; assets logged in docs/brand/asset-register.csv | 2026-11-27 |
| CP1 | Checkpoint: direction + coded hero | done: approved by freelancer ("go ahead"); headline, still hero kept | docs/design/cp1/ | 2026-11-27 |
| 3 | UX + Figma | **dropped** (D-005) | | 2026-11-27 |
| 4 | Architecture | done | docs/architecture/system-overview.md, docs/security/threat-model.md, D-010/D-011 | 2026-11-27 |
| 5 | Local repo + demo submission adapter (no backend) | done | local git `main`, origin added (never pushed); src/lib/quote.ts `submitQuote` demo adapter (no network, unit-tested) | 2026-11-27 |
| 6 | Build | done | 39 static pages EN/FR (home, 4 solutions, 6 case studies + gallery/lightbox, estimator, contact, about, privacy, global 404), sitemap.ts/robots.ts, OG + favicons, .github/workflows/deploy.yml (written, not run); lint ✅ tsc ✅ vitest 22/22 ✅ build ✅; Windows segment-file workaround scripts/fix-segments.mjs | 2026-11-27 |
| 7 | QA + security + production readiness (sitemap, robots, SEO, performance, cookies, privacy) | done | docs/test-plan.md (Playwright 101 ✅, axe 0 serious/critical, Vitest 22 ✅, audit 0, secret scan clean, base-path build ✅); docs/production-readiness.md; docs/qa/lighthouse/ (perf 91–100, a11y 100, BP 100) | 2026-11-27 |
| 8 | Deploy | **freelancer** (D-006) | | 2026-11-27 |
| 9 | Deliverables (incl. push/deploy instructions) | done | README.md, docs/deliverables/README.md (links, runbook, push steps, known issues) | 2026-11-27 |
| 10 | Showcase: **Behance graphics + copy (product & UX)** → LinkedIn → Instagram → TikTok drafts | done (drafts) | docs/content/ (Behance cover + 12 modules + GIF, LinkedIn, Instagram 5 slides, TikTok script + vertical footage); all marked draft | 2026-11-27 |
| CP2 | Checkpoint: final site + showcase review | pending | | |
| 11 | Retrospective | pending | | |

## Blockers & decisions needed
- Open: hero video. Still image + Ken Burns ships unless a free clip within the 4 MB budget is found in phase 6.
