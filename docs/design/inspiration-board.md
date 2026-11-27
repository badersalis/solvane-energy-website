# Inspiration Board — Solvane Energy

The freelancer's own inspirations come first in design decisions. Every item here is reviewed in `design-research` and either adopted, adapted or set aside with a reason, so the final design can be traced back to what inspired it.

**How to add more:** drop files in `docs/design/inspiration/`, paste links below, or describe it in words. Say what exactly inspires you and how much (★–★★★).

> Reference files are for internal inspiration only. They are never shipped, published or copied as a whole. Anything used in the product is recreated or sourced with a verified licence.

## 1. Freelancer inspirations

| # | Link or file | Category | What exactly inspires you | Strength | Notes / where you picture it |
|---|---|---|---|---|---|
| 1 | `inspiration/ref-01-cinematic-wind-hero.png` (original: `references/image.png`) | layout · photography · surfaces · typography · tone | Full-bleed landscape hero (wind turbines, mountains, sky); frosted pill navigation; floating glass info cards in the lower corners; large centred grotesk headline; white pill CTA with a blue circular arrow; teal-tinted grade | ★★★ (primary) | Homepage hero and overall art direction. **This is a real company's site ("SUNROCK"): use principles only. Never copy its wordmark, wording, figures or exact composition** (D-002) |
| 2 | Words (intake C11) | colour palette | Turquoise/teal atmosphere, deep forest green, white typography, subtle electric-blue accents | ★★★ | Global palette; light and dark section modes |
| 3 | Words | surfaces | Frosted-glass navigation, floating glassmorphism info cards | ★★★ | Nav, stat cards, estimator panel, project overlays |
| 4 | Words | typography · layout | Large modern typography, generous spacing | ★★★ | Display type scale, section rhythm |
| 5 | Words | animation | Smooth scrolling, parallax, elegant reveal animations, sophisticated page transitions | ★★★ | Global motion system |
| 6 | Words | photography | Cinematic wind turbines, solar farms, natural landscapes | ★★★ | Hero video, solution and project imagery |
| 7 | Words | tone | Immersive, Premium, Sustainable; futuristic yet natural; light and dark sections | ★★★ | Everything |

**Things you dislike or want to avoid:**
- Generic corporate templates; stock-site sameness.
- (Studio rule) Anything that makes the concept look like a real, existing energy company.

## 2. Analysis (filled in by `design-research`, phase 2)

| # | Element pulled out | Why it works | How we adapt it (not copy) | Fits brand/audience? | Effort | Perf / a11y risk and fallback | Decision |
|---|---|---|---|---|---|---|---|
| 1 | | | | | | | |

## 3. Studio-found references (phase 2)

| # | URL | Date accessed | Element | Why it works | Proposed use | Decision |
|---|---|---|---|---|---|---|
| S1 | | | | | | |

## 4. Delight backlog (initial proposals, to be ranked in phase 2)

| Effect | Source | Where it appears | Priority | Effort | Reduced-motion / fallback | Status |
|---|---|---|---|---|---|---|
| Cinematic video hero with slow parallax and a teal colour grade | #1, #6 | Home hero | Must | M | Poster still, no parallax | Proposed |
| Frosted pill nav that condenses on scroll | #1, #3 | Global | Must | S | Static solid nav | Proposed |
| Floating glass stat cards with count-up | #1, #3, #5 | Hero / impact section | Must | S | Final values, no motion | Proposed |
| Staggered headline reveal (line/word mask) | #4, #5 | Section headings | Should | S | Instant render | Proposed |
| View-Transition page transitions (shared image → case study) | #5 | Projects → case study | Should | M | Plain navigation | Proposed |
| Estimator with live animated gauge / energy-flow visual | #5 | Estimator | Should | M | Static numbers | Proposed |
| Subtle electric-blue "energy line" accent tracing on scroll | #2, #5 | Section dividers | Nice | M | Static line | Proposed |

## 5. Traceability: inspiration → final design
Filled in by `visual-direction` and `ui-ux-design`, and checked at design QA.

| Inspiration # | Adopted as (token, component, effect) | Where in the product | Implemented and verified? |
|---|---|---|---|
| 1 | Full-bleed landscape hero; frosted pill nav; floating glass cards (re-composed into a right column, own copy, figures labelled illustrative) | Home hero, Header | ✅ CP1 captures |
| 2 | Tokens forest/pine/teal/lagoon/turquoise/mist + electric accent; teal photo grade | globals.css `@theme` | ✅ |
| 3 | `.glass` / `.glass-strong` surfaces with no-blur fallback | Nav, hero cards, language switch | ✅ |
| 4 | Geist display scale clamp(…, min(6.2vw,10svh), 6.25rem) | Headlines | ✅ |
| 5 | Line-mask headline reveal, fade-up stagger, Ken Burns, desktop parallax; reduced-motion overrides | Hero | ✅ (rest of motion in phase 6) |
| 6 | Unsplash Y9wuiqNawrA wide + portrait crop | Hero | ✅ |
