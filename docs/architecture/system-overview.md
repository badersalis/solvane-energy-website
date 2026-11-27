# System Overview — Solvane Energy website

## Context and users
Public, anonymous marketing site for a fictional renewable-energy brand (EN default, FR). Personas and journeys: `docs/requirements.md`, `docs/design/ux-spec.md`.

## Functional requirements
F1–F7 in `docs/requirements.md`: immersive home, solutions, projects with case studies, savings estimator, demo quote form, responsive navigation, animated impact stats; plus About, Privacy, 404.

## Non-functional requirements
Static hosting (GitHub Pages), no server and no backend (D-007); WCAG 2.2 AA; Lighthouse mobile ≥ 85, LCP < 2.5 s, CLS < 0.1, ≤ 200 KB initial JS per route; no cookies, no third-party runtime requests (D-011); noindex by default (D-010).

## Proposed stack and rationale
Next.js 16 App Router with `output: "export"`, TypeScript, Tailwind CSS 4, Geist via `next/font`. Motion is CSS-first (keyframes, IntersectionObserver reveals); no animation library is shipped unless a need appears (Lenis/Motion stay installed but unused, to be removed if unused at QA). Vitest for unit tests, Playwright for e2e and captures.

## Component boundaries
```
src/
  app/
    (redirect)/            "/" → /en or /fr (client, static export has no redirects)
    [lang]/                root layout per locale: <html lang>, Header, Footer
      page.tsx             Home
      solutions/[slug]/    4 solution pages (generateStaticParams)
      projects/[slug]/     6 case studies (generateStaticParams)
      estimator/ contact/ about/ privacy/
    sitemap.ts robots.ts   static metadata routes
  components/
    brand/ layout/ ui/     Logo, Header, Footer, ArrowChip, Reveal, Section
    home/ solutions/ projects/ estimator/ contact/
  content/                 typed, bilingual content: solutions.ts, projects.ts, testimonials.ts
  i18n/                    locales, dictionaries (UI strings), getDictionary
  lib/                     estimator.ts (pure maths), asset.ts, site.ts (base URL, indexable flag)
```
Server Components render all content at build time; client components only where interaction is needed: Header, Reveal, CountUp, ProjectFilter, Lightbox, Estimator, QuoteForm, RootRedirect.

## Data flow
Build time: content modules + dictionaries → static HTML per locale and route.
Run time: the estimator computes in the browser (`lib/estimator.ts`). "Get a precise quote" navigates to `/[lang]/contact/?type=…&kwh=…&kwp=…&location=…`; QuoteForm reads the query string and pre-fills. Submitting runs validation, then the **demo adapter** (`submitQuote()` resolves after 600 ms, with no network request) and shows the "Demo, no data was sent" state.

## Data model
No persistence. Typed content only:
- `Solution { slug, image, title/summary/body/includes[]/faq[] per locale, sizeRange, relatedProjects[] }`
- `Project { slug, category: residential|ci|utility|storage, region, capacityKwp, year, images[], title/summary/challenge/solution/outcomes[] per locale }`, with all figures flagged illustrative in the UI.
- `QuoteRequest` (in memory only) `{ name, email, phone?, customerType, country, solution?, monthlyBill?, message?, consent, website (honeypot) }`.

## API and integrations
None at run time. Submission adapter interface `submitQuote(req): Promise<{ ok: true } | { ok: false; error }>`, so a real backend (e.g. a Supabase insert-only table or an email service) can replace the demo implementation later.

## Trust boundaries
Browser only. No secrets exist in the project. See `docs/security/threat-model.md`.

## Reliability and operations
Static files on a CDN (GitHub Pages). Rollback means redeploying a previous commit. No monitoring in v1 (out of scope).

## Cost assumptions
€0: GitHub Pages, open-source dependencies, free-licence media.

## Open risks
GitHub Pages cannot set custom security headers (CSP via `<meta>` only) or serve a project-level robots.txt; recorded in `docs/production-readiness.md`.
