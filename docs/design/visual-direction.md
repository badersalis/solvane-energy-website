# Visual Direction — Solvane Energy

Status: **proposed for CP1** · 2026-11-27 · Inputs: inspiration board #1–#7, UX spec.

## Concept: "Clear air, quiet power"
Solvane should feel like stepping outside on a bright, clean day: open skies, living landscapes and calm confidence. Technology is present but never loud. It shows up as precise glass surfaces, thin electric-blue lines of energy and exact numbers. The vibe is **immersive, premium, sustainable**.

What we take from reference #1 (principles only, D-002): a full-bleed landscape hero, frosted pill navigation, floating glass information cards, and a large centred grotesk headline. **What we change:** our own wordmark and mark, a teal-graded photo instead of a natural grade, a different composition (headline left-weighted on desktop, cards stacked, not mirrored to both corners), our own copy, and no figures presented as facts.

## Wordmark and mark
- **Wordmark:** "SOLVANE" set in Geist SemiBold, caps, tracking +0.14em; "ENERGY" is optional as a small descriptor, tracked +0.32em.
- **Mark:** a sun disc cut by a single swept vane arc. The disc is solar, the vane is wind. It reads at 16 px as a favicon. Monochrome white on media, deep forest on light sections.
- Built as inline SVG (`src/components/brand/`), not an image.

## Colour tokens
| Token | Hex | Use |
|---|---|---|
| `abyss` | #04140F | Deepest dark sections, footer |
| `forest` | #0A2A22 | Dark section background |
| `pine` | #0F3D33 | Cards on dark, borders |
| `teal` | #13756A | Brand primary, links on light |
| `lagoon` | #1FA394 | Highlights, data marks |
| `turquoise` | #7FE0D2 | Glow, accents on dark, chart fill |
| `mist` | #EAF4F1 | Light section background |
| `white` | #FFFFFF | Type on media, surfaces |
| `electric` | #2E7BFF | Accent: CTA arrow chip, focus ring, energy lines (sparingly) |
| `ink` | #0B1F1A | Body text on light |
| `ink-muted` | #4A615B | Secondary text on light (≥ 4.5:1 on mist) |

Glass on media: `rgba(255,255,255,.12)` fill, `rgba(255,255,255,.28)` 1 px border, `backdrop-filter: blur(18px) saturate(140%)`, inner highlight at the top edge.
Photo grade: a teal colour layer (`#0F5C55`, mix-blend `color`, 22 %) plus a vertical scrim (`#04140F` 35 % → 0 % → 70 %) that guarantees text contrast.

Light/dark rhythm: dark hero → light (mist) solutions → dark (forest) impact → light projects → dark estimator → light testimonials → dark CTA/footer.

## Typography
- **Geist** (OFL, self-hosted via `next/font`). One family keeps it premium and calm.
- Display: 600 weight, tracking −0.035em, fluid `clamp(2.75rem, 6.2vw, 6.25rem)`, line-height 0.98.
- H2 `clamp(2rem, 3.6vw, 3.5rem)` · H3 1.5rem · body 1.0625rem/1.6 · small caps labels 0.75rem tracked +0.18em.
- Numbers use tabular figures (`font-variant-numeric: tabular-nums`) in stats and the estimator.

## Spacing, radius, elevation
- 4 px base; section padding `clamp(5rem, 12vw, 10rem)`; content max width 1320 px; 12-column grid with 24 px gutters.
- Radius: pills 999 px · cards 28 px · inputs 16 px · images 24 px.
- Elevation through glass and light, not heavy shadows: `0 30px 80px -40px rgba(4,20,15,.55)`.

## Motion tokens
| Token | Value | Use |
|---|---|---|
| `ease-out-soft` | cubic-bezier(.22,1,.36,1) | Reveals, transitions |
| `dur-ui` | 220 ms | Hover, press, toggles |
| `dur-reveal` | 900 ms | Text and card reveals (stagger 80 ms) |
| `dur-hero` | 1400 ms | Hero entrance |
| Parallax | ≤ 12 % translate on hero media | Desktop only |
| Ken Burns | scale 1.08 → 1.0 over 18 s | Hero still, when video is unavailable |
Reduced motion: no parallax, Ken Burns or count-up; 200 ms opacity fades only.

## Imagery
- Wide, bright, natural: wind and solar in living landscapes, people at a human scale on project pages, never staged handshakes.
- Everything gets the teal grade for consistency. Sources: Unsplash (free licence), logged in `docs/brand/asset-register.csv`.
- Hero: Unsplash `Y9wuiqNawrA` (Huynh Linh), wind farm, mountains and green fields. The hero video stays an open item: a free clip is sourced in the build phase, and the still with Ken Burns ships if none fits the 4 MB budget.

## Signature effects (from the delight backlog)
1. Cinematic hero: teal-graded media, slow drift, staggered headline mask reveal, glass cards floating in.
2. Frosted pill nav that condenses and gains opacity on scroll.
3. Count-up stats in glass cards (labelled *Illustrative*).
4. A thin electric "energy line" that traces section dividers on scroll (Nice to have).
5. Shared-element transition from project card to case-study hero (View Transitions, Should).
