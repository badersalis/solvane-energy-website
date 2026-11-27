# Deliverables — Solvane Energy (self-initiated showcase)

Status: built and verified locally, 2026-11-27. **Not pushed or deployed by the studio (D-006).**

## Links

| Item | Where |
|---|---|
| Repository (remote, empty until you push) | https://github.com/badersalis/sunrock-energy-website (rename to `solvane-energy-website` recommended) |
| Live site | after your push: `https://badersalis.github.io/<repo>/` |
| Local preview | `npm run build && npm run serve` → http://localhost:4173 |
| Figma | none: dropped in favour of Behance graphics (D-005) |
| Backend | none: demo submission adapter (D-007) |
| Showcase drafts | `docs/content/` |

## Documentation

| Document | Path |
|---|---|
| Launch Brief + acceptance criteria | `docs/project-brief.md` |
| Requirements + estimator assumptions | `docs/requirements.md` |
| UX spec (IA, journeys, flows) | `docs/design/ux-spec.md` |
| Visual direction (tokens, type, motion) | `docs/design/visual-direction.md` |
| Architecture | `docs/architecture/system-overview.md` |
| Threat model | `docs/security/threat-model.md` |
| Test plan + results | `docs/test-plan.md` |
| Production readiness (SEO, perf, cookies, privacy) | `docs/production-readiness.md` |
| Lighthouse reports | `docs/qa/lighthouse/` |
| Asset licences | `docs/brand/asset-register.csv` |
| Decisions | `docs/decision-log.md` |

## Push and deploy (you)

```bash
# optional: rename the repo on GitHub first, then
git remote set-url origin https://github.com/badersalis/solvane-energy-website.git
git push -u origin main
```

Then Settings → Pages → Source: GitHub Actions. The workflow runs lint, typecheck, unit tests and the build before deploying. Full checklist: `docs/production-readiness.md` §7.

## Runbook

| Task | How |
|---|---|
| Edit copy | `src/i18n/dictionaries/pages-en.ts` / `pages-fr.ts`, `en.ts` / `fr.ts` |
| Edit solutions or case studies | `src/content/solutions.ts`, `src/content/projects.ts` |
| Add a photo | `node scripts/process-images.mjs <src.jpg> public/media/photos/<name> 640,1280,1920` and log it in the asset register |
| Change estimator defaults | `src/lib/estimator.ts` (update `docs/requirements.md` and the tests) |
| Allow indexing | set `NEXT_PUBLIC_SITE_INDEXABLE: "true"` in the workflow |
| Connect a real form backend | replace `submitQuote` in `src/lib/quote.ts` (keep validation and the honeypot), then add a cookie and consent review and update the privacy notice |
| Regenerate OG image | `node scripts/make-og.mjs` |

## Known issues

- Simulated mobile LCP is 2.6–3.3 s on some pages, against a 2.5 s target (observed about 0.4 s).
- `robots.txt` is not read by crawlers on a Pages *project* site; the per-page meta robots tags apply instead.
- On Windows, Next 16's export writes segment prefetch files in nested folders; `postbuild` (`scripts/fix-segments.mjs`) flattens them. Linux CI is unaffected.
- No manual screen-reader pass yet (automated axe only).
- Commit `43b2999` contains your contact email in `docs/project-brief.md` (removed in a later commit). Scrub the history before the first push if you don't want it public.
