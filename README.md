# Strange Ramblings — Design System

A personal site and LLM-orchestration platform built in SvelteKit. This design system captures its warm-brutalist visual language so agents can create on-brand mocks, slides, and prototypes.

**Source:** `zerosumpain/SR-Main` (private), branch `master`. Svelte 5 + SvelteKit 2 + Tailwind v4. Also referenced: `vps-strange-rambling`, `Strange-Rambling-Site`.
**Live:** strangeramblings.com

## What's here

Strange Ramblings is John Kelly's personal site — part blog, part live-data canvas, part LLM orchestrator. The homepage shows his live heart rate (BPM), weather, and steps, rendered as a pulsing particle "biome" background. Everything is written in first person; the tone is low-ceremony and technical.

Products represented:
- **Main site (`/`, `/blog`, `/projects`, `/health`, `/live`)** — public-facing. Hero vitals, writing, live walks/hikes tracking.
- **JKAI (`/jkai`)** — private LLM chat hub with conversations, prompts, workflows, builds, intel, and channel integrations (WhatsApp).
- **Admin (`/admin`)** — model defaults, OpenRouter config, internal tools.
- **Capture / Deep Dive / Quick Answer** — agentic tools for research and summarisation.

## Index

- `README.md` — this file
- `colors_and_type.css` — CSS variables (fonts, colors, semantic tokens)
- `fonts/` — webfont references (Google Fonts: Archivo Black, DM Sans, JetBrains Mono)
- `assets/` — logos, favicons, brand visuals
- `preview/` — design-system specimen cards (registered in the Design System tab)
- `ui_kits/site/` — marketing site UI kit (hero, nav, blog list, writing, biome)
- `ui_kits/jkai/` — JKAI chat hub UI kit (sidebar, chat, metrics strip)
- `SKILL.md` — agent skill entrypoint

---

## CONTENT FUNDAMENTALS

**Voice.** First-person, present-tense, plain. John is speaking directly. Example from the hero: *"I'm John Kelly and these are my vitals, right now."* — it tells you who, what, and when in eleven words, with a comma where a copywriter might have put a dash.

**Address.** Uses "I" and "you" freely. Not corporate "we". The user is invited, not sold to: *"You can toggle it off if it's distracting (bottom right)."*

**Casing.** Three registers, used deliberately:
- **ALL-CAPS HEAVY DISPLAY** — page titles, hero type, section labels on marketing pages. Archivo Black at 64–120px.
- **UPPERCASE MONO LABELS** — 11px JetBrains Mono, letter-spacing 0.15em. Used for section labels (`THE BIOME`, `WRITING`), nav items, metadata chips (`LIVE`, `120 BPM`, `12°C / CLEAR`).
- **Sentence case body** — DM Sans, normal weight, no affectation. *"When my heart rate rises, the particles quicken."*

**Emoji.** None. There is no emoji use anywhere in the codebase. Do not add.

**Unicode icons.** Rare but present: `◉` / `○` for toggles, `←` / `→` for nav, `/` as a visible separator between metadata chunks (`LIVE / Hampstead Heath / 4.2 km / 1h 12m / +84m`).

**Vibe.** Brutalist-but-warm. The site is a "living canvas" — it knows it's running on one person's biology. Copy treats the reader like a peer reading a terminal. No marketing hedges, no "powered by", no taglines-as-mission-statements. Numbers and real data are the decoration.

**Example copy patterns:**
- Metadata pills: `120 BPM / 8,243 STEPS` — space-ensp separator, slash as divider.
- Section callouts (three-column): `PULSE / WEATHER / RECOVERY` — one noun, display weight, 2-sentence explainer beneath.
- Link labels: `All posts →`, `← Home`. Arrows included.
- Footer: terse utility list — `GitHub`, `Email`, `Health`, `Admin`. No descriptions.

---

## VISUAL FOUNDATIONS

**Palette.** Warm brutalist, high-contrast. Cream (`#ede4d4`) backgrounds, deep coffee (`#1a1008`) text, burnt orange (`#c4570a`) accent. No blues, no purples, no grey. Text-on-background uses RGBA of the text color (never a separately defined grey) — so `--text-muted: rgba(26, 16, 8, 0.65)`. This means all shadows and dividers share a color family with the copy; everything feels unified.

**Type.**
- Display: **Archivo Black** — heavy, uppercase, letter-spacing `-0.02em`, line-height `0.9`. Used for hero numerals, page titles, brand mark.
- Body: **DM Sans** — 400/500/700, italic for emphasis.
- Mono: **JetBrains Mono** — 400/500 for labels, nav items, timestamps.

Hierarchy is enforced by **weight and case**, not size alone. A 12px mono label and a 64px display number can sit next to each other without competing — the mono is wearing a uniform.

**Spacing.** Loose and airy on marketing pages (px-6 sm:px-10 md:px-16), tight and dense inside JKAI (chat-app conventions). Vertical rhythm is in 4px increments via Tailwind.

**Backgrounds.**
- Primary: solid cream `--bg`.
- Secondary sections: `--bg-section` = `rgba(26,16,8,0.04)` — faintest tinted band to separate writing from biome.
- **Grain overlay** — SVG fractal noise at 3% opacity, fixed, covers viewport, `pointer-events: none`. This is brand-defining; every page wears it.
- **The Biome** — procedural particle canvas (Three.js → Canvas 2D → static gradient fallback). Pulses with heart rate; wind direction/speed drives drift; recovery score tints saturation. This is the signature visual.

**Animation.** Minimal, mechanical. `transition: 0.2s ease-out` is the dominant rule. No bounces, no overshoot, no springs. Live dot pulses at 1.5s ease-in-out. Scroll-reveal fades are short (200–400ms). The only expressive motion is the biome canvas itself.

**Hover states.** Three patterns:
1. Nav links: color shifts from `--text-muted` to `--text-primary`, thin 2px orange underline slides in from left (`transform: scaleX(0→1)`), numbered prefix (`01`, `02`) flips to orange.
2. Blog post rows: full-row background tint `rgba(196,87,10,0.04)`, title color flips to `--accent`.
3. Brand mark: color flips to `--accent`.

No opacity changes, no scale transforms, no shadow lifts. Color is the hover language.

**Press states.** Not explicitly styled — native browser active is used. Buttons with `--accent` backgrounds darken to `--accent-hover: #a84808` on hover (same for press).

**Borders.** `1px` hairlines for dividers (`--divider`), `2px` for card emphasis (`--card-border`), `3px` for accent strips (the left-border motif). Border-radius is `2px` by default — almost-square — or `100px` for pills (live banners, status chips). Cards are often fully square.

**Shadows.** **None.** There are no box-shadows in the base system. Depth is implied through borders and backgrounds only. The one exception: the live-pulse dot has a small `box-shadow` used as a glow, not as elevation.

**Protection / capsules.** The site uses capsules for real-time metadata (LiveWalkBanner — 100px radius pill, tinted accent bg, 1px accent border) but never for buttons or inputs. Cards are rectangular.

**Layout rules.**
- Site nav: sticky top, 56px tall (48px mobile), `backdrop-filter: blur(10px) saturate(1.1)`, `color-mix(bg 88%, transparent)`. Thin bottom divider.
- Horizontal rules: `.rule` — 2px of `--text-primary` at 8% opacity. Used liberally between sections.
- Hero sections are `min-h-screen`, bottom-anchored metadata, centered content.

**Transparency / blur.** Reserved for the sticky site-nav and a few modal overlays. Not used on cards or buttons. Grain is the one universal transparent layer.

**Imagery.** Warm, grainy, natural-light. Blog cover images are ~80–96px squares on the list view. When in use, they sit left of the title. There are no stock-photography vibes; the site is text-forward.

**Cards.** `.card` = solid background `rgba(26,16,8,0.07)`, `2px` border `rgba(26,16,8,0.18)`, `1.5rem` padding, **no rounding**, no shadow. `.accent-strip` = `3px` left border in orange, `1rem` left padding — used for inline callouts and metadata columns.

**Corner radii.** `0` (cards, buttons), `2px` (nav links), `rounded` (small blog thumbnails ~4px), `100px` (pills/capsules). No 8/12/16 radii — the system skips the "modern SaaS" middle.

---

## ICONOGRAPHY

Strange Ramblings is **text-forward, not icon-forward**. Icons appear in three narrow contexts only:

1. **Inline SVGs drawn by hand in components** — hamburger menus (3 horizontal lines), close X, small decorative marks. These are 20×20 `<svg>` elements with `stroke="currentColor"`, `stroke-width="1.5"`, `fill="none"`. Written directly into Svelte components, not pulled from a library.
2. **Unicode arrows and glyphs as text** — `←` `→` `◉` `○` `/`. Treated as typography, not iconography.
3. **Favicon / brand mark** — `static/favicon.svg` is a 32×32 rounded-square with an `S` and `R` set in system-ui thin, copied to `assets/favicon.svg`. The `src/lib/assets/favicon.svg` is a stock Svelte logo (not brand; ignore).

**No icon font**, no Lucide/Heroicons/Feather dependency. **No emoji.** The codebase uses `@whiskeysockets/baileys` for WhatsApp and `highlight.js` for code — but neither ships UI icons.

**For this design system:** when an icon is genuinely needed in a mock (e.g. a chat send button), use a **Lucide** icon via CDN with `stroke-width="1.5"` and `currentColor` — this matches the hand-drawn inline SVGs in the codebase most closely. Flag any substitution in the mock.

**Assets copied:**
- `assets/favicon.svg` — brand SR mark
- `assets/biome-preview.svg` — static gradient stand-in for the particle biome (for card previews where Three.js isn't practical)
