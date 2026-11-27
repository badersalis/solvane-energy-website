# Assumptions and Unknowns — Solvane Energy

Updated 2026-11-27 (intake).

## Confirmed facts (from the freelancer, 2026-11-27)
| Item | Evidence |
|---|---|
| Self-initiated showcase, fictional brand; public showcase allowed | Intake answers A2 |
| EN default + FR; based in Côte d'Ivoire, international positioning | A5 |
| No AI, no accounts, no admin in v1 | B7, B9 |
| No brand assets exist; create an original identity | C10 |
| Checkpoints: after design and before public showcase. Nothing published or deployed before checkpoint 2 | D14 + closing instruction |
| Dedicated Supabase project preferred; `ruelook` must not be used or modified; fall back to a demo flow if none is available | D13. **Superseded:** no Supabase in v1 (D-007, 2026-11-27) |
| Brand renamed from SunRock to **Solvane Energy** | Freelancer's choice, 2026-11-27 (D-002) |
| Supabase org "roleback" has 2/2 free projects active (`roleback`, `ruelook`) | `list_projects`, 2026-11-27 |
| "Sunrock" is a real Dutch/European solar developer; other "SunRock/Sunrock" solar firms exist in the US | Web search 2026-11-27: bcorporation.net, weforum.org, seia.org, solarreviews.com |

## Assumptions (default applied)
| Item | Default applied | Confidence | Validate in |
|---|---|---|---|
| Repo name | Freelancer supplied https://github.com/badersalis/sunrock-energy-website.git (public, empty). Recommended rename to `solvane-energy-website` before first push | Medium | Freelancer, before first push |
| Solution set | Residential · C&I · Solar farms & hybrid wind-solar · Storage & energy management | Medium | Phase 1 |
| 6 fictional case studies across Côte d'Ivoire, West Africa, Europe | Medium | Phase 1 |
| Estimator currencies | XOF (default for CI), EUR, USD; tariff editable | Medium | Phase 1 |
| Estimator presets (irradiance) | Sourced from PVGIS / Global Solar Atlas with citation in phase 1; until then labelled "assumption" | Medium | Phase 1 |
| Hero media | Free-licence stock video (wind/solar landscapes); poster still as fallback | Medium (availability of a fitting clip) | Phase 2 asset sourcing |
| Typography | Large modern grotesk (OFL), e.g. a Fontshare/Google family, chosen in visual direction | Medium | Checkpoint 1 |
| Personas | Assumed from the brief, not researched | Low | n/a (concept) |

## Unknowns
| Item | Owner | Next step |
|---|---|---|
| Is "Solvane Energy" free of trademark conflicts? A first-pass web search found no exact match in energy; near names: Solvéo Énergie (FR), Solvana (US) | Delivery Lead | Deeper clearance search in phase 2 (web, WIPO Global Brand DB, OAPI). Not legal advice |
| A fitting free hero video exists at sufficient quality and size | Delivery Lead | Phase 2 |

## Risks
| Risk | Mitigation |
|---|---|
| Visitors mistake the concept for a real company | Footer disclaimer, "Illustrative" labels, `.example` contact details, showcase framing as a concept (AC-01/02) |
| Reference over-copied | Principles only; design QA checks against inspiration board (AC-03) |
| Heavy motion/video hurts performance or accessibility | Budgets (AC-12), reduced-motion and Save-Data fallbacks (AC-04/09), scrim for contrast |
| Estimator read as financial advice | "Indicative" labelling, visible editable assumptions, CTA to quote |
| Real personal data collected later without safeguards | Demo-only data in v1; documented requirements (privacy notice, ARTCI/GDPR review, rate limiting) before real use |
