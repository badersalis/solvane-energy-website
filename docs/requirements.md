# Product Requirements — Solvane Energy website (v1)

Source of scope: Launch Brief (`docs/project-brief.md`, AC-01…AC-16). Amended by D-005 (no Figma), D-006 (no GitHub actions by studio), D-007 (no backend). Personas are **assumptions** (fictional brand, no research).

## Problem
A renewable-energy company needs a premium, trustworthy site that explains what it installs, proves it can deliver, gives visitors a first idea of savings and turns them into quote requests, for visitors in Côte d'Ivoire, wider Africa and Europe, in English and French.

## Users and jobs-to-be-done (assumed)
| Persona | Job | What they need from the site |
|---|---|---|
| **Awa, homeowner, Abidjan** | "Help me know if solar is worth it for my house, before I talk to a salesperson." | Plain explanation, an honest estimate, low-friction quote request, mobile-first |
| **Marc, facilities director, logistics site (CI / Europe)** | "Show me you can deliver C&I projects at scale and cut our energy cost." | Solution depth, case studies with specs, credible process, fast contact |
| **Nadia, partner/investor, international** | "Is this a serious, well-run company worth partnering with?" | Impact, portfolio breadth, brand quality, EN/FR |
| Showcase audience: prospective clients of bader.salis | "Can this person design and build a premium product?" | Craft, motion, responsiveness, clarity of UX thinking |

## Goals and measurable outcomes (v1)
- Every must-have from the Launch Brief implemented and passing AC-01…AC-15.
- Estimator → quote hand-off works in ≤ 3 interactions from the estimator result.
- Performance and accessibility budgets met (AC-11, AC-12).

## Non-goals
Accounts, admin/CMS, AI, blog, live chat, payments, email/CRM, analytics, real lead handling, backend, languages beyond EN/FR.

## MVP features and user stories

### F1 Immersive homepage
- US-1.1 As a visitor, I immediately understand what Solvane does and can act on it.
  - Hero: full-bleed landscape media (video loop, poster fallback), headline, subline, primary CTA "Get a quote", secondary CTA "Estimate your savings". (AC-04)
  - Frosted pill navigation: Solutions · Projects · Estimator · About · Contact; language switch; condenses on scroll.
  - Two floating glass cards (impact teaser, labelled *Illustrative*).
- US-1.2 As a visitor scrolling, I get a guided story: solutions overview → how it works (4 steps) → featured projects → impact stats → estimator teaser → testimonials (*Illustrative*) → final CTA.

### F2 Solutions & services
- US-2.1 As a visitor, I can compare solution types on one index page (cards with who it's for, typical size range, key benefit).
- US-2.2 As a visitor, I can open a solution page with: overview, who it's for, what's included, how it works, related projects, FAQ (accordion), CTA to quote with the solution pre-selected.
- Solutions: Residential solar · Commercial & Industrial · Solar farms & hybrid wind-solar · Storage & energy management.

### F3 Projects portfolio
- US-3.1 As a visitor, I can filter projects by category (Residential, C&I, Utility, Storage) and region without reload. (AC-07)
- US-3.2 As a visitor, I can open a case study: hero image, key specs (capacity, type, location, year; all *Illustrative*), challenge → solution → illustrative outcomes, gallery with keyboard-operable lightbox, next project.
- 6 fictional case studies.

### F4 Solar savings estimator
- US-4.1 As a homeowner/business, I enter: location preset, monthly electricity bill **or** monthly consumption (kWh), currency (XOF/EUR/USD), tariff (editable), roof/site type, and coverage target (%). Results update live. (AC-05)
- US-4.2 Outputs: recommended system size (kWp), annual production (kWh), annual savings, indicative payback range, CO₂ avoided per year, plus a coverage visual.
- US-4.3 Every assumption is visible in an "Assumptions" panel, with its source or the label "assumption", and can be edited.
- US-4.4 "Get a precise quote" opens the quote form pre-filled with location, consumption, system size and customer type.
- Default assumptions:

| Assumption | Default | Source |
|---|---|---|
| Specific yield, Côte d'Ivoire | 4.58 kWh/kWp/day (national average) | *Scientific African*, Mar 2026, via DOAJ (doaj.org/article/12a8ff372dc7406d90b8bba12148ee5a), accessed 2026-11-27 |
| Specific yield, other presets (Sahel, Southern Europe, Northern Europe) | 5.2 / 4.2 / 2.7 kWh/kWp/day | **Assumption**, to verify with Global Solar Atlas |
| Tariff | 90 XOF/kWh · 0.25 EUR/kWh · 0.20 USD/kWh | **Assumption**, editable |
| Installed cost | 550,000 XOF/kWp · 1,000 EUR/kWp · 1,100 USD/kWp | **Assumption**, editable |
| Grid CO₂ factor | 0.45 kg CO₂/kWh | **Assumption**, editable |
| Coverage target | 70 % | Default, editable |

Payback is shown as a range (±20 %) to signal uncertainty. The result is labelled "Indicative estimate, not an offer".

### F5 Quote request / contact form
- US-5.1 As a visitor, I can request a quote with: name*, email*, phone, customer type* (Home / Business / Industrial / Partner), country*, solution interest, monthly bill, message, consent* (links to the privacy notice). (AC-06)
- US-5.2 I get accessible inline validation, and a clear success state marked "Demo — no data was sent" (no network request, D-007). The honeypot silently rejects bots.
- Contact block uses placeholders only: `hello@solvane.example`, `+225 00 00 00 00 00`, "Abidjan, Côte d'Ivoire" (city only).

### F6 Responsive, mobile-first navigation
- US-6.1 On mobile, a full-screen menu with large links, language switch and CTA; focus trapped, Esc closes, scroll locked. (AC-10)

### F7 Animated statistics & impact
- US-7.1 As a visitor, I see impact figures count up once when visible, labelled "Illustrative concept figures"; final values shown under reduced motion. (AC-09)

### Supporting pages
About (story, mission, values, approach) · Privacy notice · 404 · footer disclaimer (AC-01) on every page.

## Permissions and roles
Public, anonymous only.

## Data and privacy requirements
- No data stored or transmitted in v1. Form state lives in memory only.
- Privacy page states that this is a concept site and that no data is collected, and lists what a real deployment would need: Côte d'Ivoire Law 2013-450 (ARTCI) and GDPR for EU visitors, a lawful basis, retention, rights, and rate limiting/captcha. Not legal advice.
- No third-party requests at runtime: fonts self-hosted, no analytics, no external embeds.

## Accessibility and localization
- WCAG 2.2 AA (AC-11); reduced motion respected everywhere; video has no audio; decorative media hidden from assistive tech.
- `/en` (default) and `/fr` routes, complete translations, `hreflang`, `lang` attribute, localized number/currency formatting (`Intl`).

## Analytics events
None in v1 (out of scope).

## Dependencies and risks
See `docs/assumptions-and-unknowns.md`. Key: hero video availability/weight; contrast on glass; illustrative labelling.

## Open decisions
None blocking. Typeface and palette are confirmed at CP1.
