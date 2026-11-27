# Showcase content — ALL DRAFTS, awaiting approval to publish

Nothing here has been posted. Every visual is built from real captures of the finished site (`behance/captures/`) or rendered from its production design tokens.

| Platform | Copy | Visuals | Status |
|---|---|---|---|
| **Behance** (primary) | `behance/behance-project.md` (title, tags, description, module order, alt text) | cover + 12 modules in `behance/modules/`, GIF `behance/estimator-live.gif` | draft |
| LinkedIn | `linkedin/linkedin-post.md` | cover, GIF; IG slides double as a document carousel | draft |
| Instagram | `instagram/instagram-post.md` | `instagram/ig-1…5.jpg` (1080×1350) | draft |
| TikTok / Reels | `tiktok/tiktok-script.md` | `behance/scroll-walkthrough-mobile.webm` + shot list | draft (needs your edit: audio, MP4 export) |

## Suggested order

1. Behance (after the site is live, add the live URL to the description).
2. LinkedIn, 1–2 days later, linking to Behance.
3. Instagram carousel, same week.
4. TikTok/Reel, the following week.

## Regenerate

```bash
npm run build && npm run serve          # site on :4173
node scripts/showcase/capture-states.mjs
node scripts/showcase/build-behance.mjs  # modules → behance/modules, ig-* → instagram/
```

Placeholders to fill before posting: `{{Behance project URL}}`, `{{CTA email from your freelancer profile}}` (kept out of this public repo on purpose).
