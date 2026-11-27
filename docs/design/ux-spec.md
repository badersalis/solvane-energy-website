# UX Spec — Solvane Energy

Input for the build and for the Behance "product & UX" story (AC-16).

## Information architecture
```
/[locale]                      Home
├── /solutions                 Solutions index
│   ├── /residential
│   ├── /commercial-industrial
│   ├── /solar-farms-hybrid
│   └── /storage
├── /projects                  Projects index (filter: category, region)
│   └── /[slug]                Case study (×6)
├── /estimator                 Savings estimator (also teased on Home)
├── /about
├── /contact                   Quote request form (accepts pre-fill via query string)
└── /privacy
404
```
Locales: `en` (default, `/` redirects to `/en`), `fr`. The language switch keeps the current path.

## Primary navigation
Desktop: wordmark · pill nav (Solutions, Projects, Estimator, About) · "Get a quote" pill (primary) · EN/FR switch. Glass bar, transparent over the hero, condensed and more opaque after 80 px of scroll.
Mobile (< 1024 px): wordmark · "Menu" pill → full-screen glass overlay with staggered links, language switch and CTA.

## Key journeys
**J1 Homeowner, "is solar worth it?"** (Awa, mobile)
Home hero → "Estimate your savings" → estimator (location preset, monthly bill) → live result → "Get a precise quote" → contact form pre-filled → success.
Design intent: an answer before any commitment; at most 3 taps from result to sent form; numbers honest and labelled.

**J2 Business buyer, "can they deliver?"** (Marc, desktop)
Home → Solutions → Commercial & Industrial → related project → case study (specs, gallery) → "Discuss a similar project" → form with the solution pre-selected.

**J3 Partner, "are they serious?"** (Nadia, desktop, FR)
Home (switch to FR) → impact section → Projects (filter Utility) → About → Contact.

## Key flows and states
**Estimator**
- Inputs: location preset (segmented/select), "I know my bill / my kWh" toggle, amount (number + slider), currency, roof/site type, coverage (slider).
- Output panel (sticky on desktop): kWp, annual kWh, annual savings, payback range, CO₂, coverage ring.
- States: defaults pre-filled (never truly empty); invalid input (inline message, last valid result kept); edited assumptions (badge "Custom assumptions" + reset).
- Hand-off: `/contact?type=home&location=ci&kwh=…&kwp=…` pre-fills the form.

**Quote form**
- States: idle → validating (on blur, then on change after the first error) → submitting (button spinner, 600 ms simulated) → success (Demo badge, summary, "Back to home").
- Errors: summary at the top on submit, linked to fields; `aria-invalid` and `aria-describedby`.

**Projects**
- Filter chips, result count announced (`aria-live`), empty state with "Clear filters".
- Case-study gallery: grid → lightbox (arrow keys, Esc, swipe, focus return).

## Motion principles
- Purposeful: motion explains hierarchy and continuity (reveal order follows reading order; shared-image transition from project card to case-study hero).
- Calm and cinematic: long, soft easing (`cubic-bezier(.22,1,.36,1)`), 600–1000 ms for reveals, 200–300 ms for UI feedback.
- Never blocks: content is readable without JS; reduced motion → no parallax, no count-up, no autoplay video, cross-fades only.

## Responsive breakpoints
360 · 390 · 768 · 1024 · 1440 · 1920. Mobile-first; hero type scales fluidly (`clamp`); glass cards stack below the hero headline on mobile.

## Accessibility notes
Text over media sits on a gradient scrim plus glass with ≥ 4.5:1 contrast (checked on the darkest and brightest frames); visible focus ring (2 px electric blue + offset); skip link; landmarks; every interactive element ≥ 44×44 px.
