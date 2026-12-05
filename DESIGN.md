# DESIGN.md — Ninja Looter Report

**Design theme:** Dark gaming UI — the addon's own in-game trading-card aesthetic, translated to a marketing site. Near-black charcoal canvas, card-style surfaces, rarity as the accent system.

## Palette

| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| Canvas | near-black | `#0d0d12` | page background |
| Surface | charcoal card | `#121218` | hero card, panels |
| Surface 2 | card inner | `#1b1b23` | nested cards, code blocks |
| Border | hairline | `#2b2b33` | 1px card borders |
| Text | near-white | `#ededf5` | headings/body |
| Muted | cool gray | `#9494a8` | secondary text |
| Accent (NLR red) | signal red | `#ff3b5c` | primary CTA, brand mark |
| Accent hot | coral | `#ff8a3d` | gradients, foil sheen, hover |

## Rarity colors (WoW canonical — use ONLY for rarity elements)

- Common `#9d9d9d` · Uncommon `#1eff00` · Rare `#0070dd` · Epic `#a335ee` · Legendary `#ff8000` · Artifact `#e6cc80`

## Typography

- **Display + UI:** `Archivo` (Google Fonts) — 700/800 for headings, tight tracking on hero.
- **Mono:** `JetBrains Mono` — slash commands, rule syntax.
- **Tooltip serif:** `Georgia, serif` — only inside mock WoW tooltips.
- Scale: hero 56–72px clamp; section h2 32–40px; body 16px/1.6.

## Spacing & radii

- Section padding: 96px desktop / 56px mobile.
- Radii: cards 16px, buttons 10px (addon uses 9–10px round boxes), pills full.

## Signature elements

- **The card:** every feature is framed like a trading card — rarity-tinted border + soft glow, mirroring the in-game popup.
- **Foil sheen:** one-shot diagonal band sweep when a card appears (rarity-tiered: 1–3 bands), then the holo foil below.
- **Need/Greed roll mock:** a live-looking group-loot roll line with the NINJA flag.
- **Rarity strip:** the six WoW rarity colors as a thin band — used as section dividers.
- **The v0.3 card (`.nc`, `assets/nlr-cards.js`):** a faithful port of the in-game card — no title bar; dark × pill top-right of the art; Announce/Whisper inside the card; class ring top-left; small item icon bottom-right when a model/portrait shows. Card text is Archivo (the addon uses Arial Narrow). Don't restyle it into a site component; change it only to track `Popup.lua`.
- **Holo foil:** real addon textures (`assets/tex/holo-*.webp`) and the 18-pattern library ported verbatim from `Popup.lua` (`assets/holo-patterns.js`, regenerate from the release tag). Layers ADD-blend (`mix-blend-mode: plus-lighter`, `screen` fallback via `--add`), slide with the cursor, a small glare tracks it, the art parallaxes ±6 px. One intro sweep per new card, never looping. Rarity sets tint + strength. Replaces the old looping CSS sheen.
- **The hand:** 5 cards on an arc (±12°/±24°, pivot 760 px below), centre card upright with a 5 px #040405 outline, sides dimmed (0.80/0.68), hover lifts 14 px, click glides to centre. Under 720 px: 3 cards, centre ≈80% of the stage, sides bleed off the edges (stage clips; never horizontal scroll).
- **Motion rules:** `prefers-reduced-motion` = no intro sweep, no cursor-following foil/parallax, no tweens (instant re-layout), no reveal animation. Heavy sections (hand, swatches) build lazily via IntersectionObserver.

## Do NOT

- No blue/purple SaaS gradients. No glassmorphism beyond 4% white overlays.
- No emojis as icons. Inline SVG only.
- Rarity colors must not be used decoratively outside rarity contexts.