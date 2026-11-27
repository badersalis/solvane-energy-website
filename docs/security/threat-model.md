# Threat Model — Solvane Energy website (light, proportionate)

## Scope and authorization
Static concept site, local build only; the freelancer deploys. No intrusive testing.

## Assets and data classification
- Brand and reputation of the freelancer (the site must not mislead).
- No personal data is stored or transmitted (demo form, D-007). No secrets.

## Actors and trust boundaries
Anonymous visitors; bots; the static host. One boundary: browser ↔ static files.

## Entry points and dependencies
Query string on `/contact/` (pre-fill); form inputs; npm dependencies (build-time and client bundle).

## Threats and abuse cases
| # | Threat | Likelihood / impact | Mitigation | Verification |
|---|---|---|---|---|
| T1 | XSS via query-string pre-fill | Low / Medium | Values only ever set as React input values (escaped); numeric params parsed and clamped; no `dangerouslySetInnerHTML` with user input | Code review + e2e with a script payload in the query |
| T2 | Visitors believe it is a real company, or try to send real personal data | Medium / Medium | Footer disclaimer, "Illustrative" labels, demo badge on success, privacy page says nothing is sent, noindex (D-010) | e2e checks for disclaimer and demo badge |
| T3 | Vulnerable or malicious dependency | Low / Medium | Lockfile, `npm audit`, minimal client dependencies | `npm audit --omit=dev` at QA |
| T4 | Third-party tracking or leaks | Low / Low | No third-party requests; fonts self-hosted | Playwright request inventory at QA |
| T5 | Clickjacking / content injection on the host | Low / Low | Static content only; CSP `<meta>` (no inline eval; Pages cannot set frame-ancestors) | Recorded limitation |

## Existing controls
Static export, no server code, React escaping, TypeScript strict mode.

## Mitigations and verification
Covered by the table above; results recorded in `docs/qa/test-plan.md` at phase 7.

## Residual risks
`frame-ancestors` and other header-only protections are unavailable on GitHub Pages. Accepted (low) for a concept site.

## External review required
Before collecting any real personal data: privacy/legal review (Côte d'Ivoire Law 2013-450/ARTCI, GDPR) and a backend security review.
