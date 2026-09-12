# design-sync notes — strange-ramblings-design

Repo-specific gotchas for future syncs. Read this before re-running.

## What this repo needed before it could sync at all

It was a static brand kit, not a package: no `package.json`, no build, no ES
exports. The components were declared as bare `function Foo()` and published
only via `Object.assign(window, {...})` for the Babel-in-browser demo pages.
`lib/source-kit.mjs` discovers components from real `export` statements, so the
converter found nothing (`[ZERO_MATCH]`) until these landed:

- `export` added to all 15 component functions in `ui_kits/{site,jkai}/components.jsx`.
  React is still a free global there (`const { useState } = React`) — that is
  fine, because `lib/bundle.mjs` externalises react to `window.React` anyway.
- `index.js` — barrel entry re-exporting both kits. Pass it as `--entry`;
  without it `PKG_DIR` resolves to `node_modules/strange-ramblings-design`,
  which never exists (npm will not self-install a package into its own repo).
- `package.json` + `scripts/build-css.mjs` (`npm run build`, wired as `cfg.buildCmd`).
- `npm install` is required before a sync: `vendorReact` reads
  `node_modules/react/umd/react.development.js`. React 18 ships UMD; **do not
  bump to React 19**, which dropped it.

## Traps that cost time

- **Babel standalone 7.29.0 is broken in module mode.** Adding `export` to the
  kits meant the demo pages needed `data-type="module"` on their `text/babel`
  script tags, and 7.29.0 then throws `.targets["esmodules"] must be a boolean`
  and renders nothing. Pinned **7.28.4** (with a recomputed SRI hash) in both
  `ui_kits/*/index.html`. Verified both pages render byte-identical to their
  pre-refactor baseline (8446 / 5185 bytes of `#root` HTML, zero console errors).
  If you ever bump Babel, re-run that check before trusting it.
- **`cfg.tokensGlob` is inert without `cfg.tokensPkg`** — `lib/css.mjs`
  `copyTokens()` returns immediately when `tokensPkg` is unset, so the tokens
  never shipped and `tokens/` came out empty while every `var(--*)` was
  undefined. This repo keeps tokens in-tree, so `scripts/build-css.mjs` inlines
  `colors_and_type.css` into `dist/styles.css` instead. `tokens/` is expected to
  be empty here; the tokens live in `_ds_bundle.css`. Do not "fix" this by
  re-adding `tokensGlob`.
- **`cfg.cssEntry` is copied verbatim, never import-inlined.** Any `@import` in
  it must resolve from the bundle root, which relative kit paths do not — hence
  the flattening step. `build-css.mjs` strips each kit's
  `@import url('../../colors_and_type.css')` for exactly this reason.
- **`.d.ts` props are worthless without help.** With no shipped types the
  extractor emits `[key: string]: unknown` for every component, which is what
  the design agent codes against. All 15 prop bodies are hand-written in
  `cfg.dtsPropsFor` — **keep them in sync when a component's props change.**
  An empty string there is falsy and silently ignored; no-prop components use
  `  /** Takes no props. */` as the body.

## Preview staging patterns

Cards render on white with 24px padding, so every preview supplies its own
ground (`background: var(--bg)`). Beyond that:

- `ChatArea` / `ConversationSidebar` are flex children — stage needs
  `display:flex` and an explicit height. `ChatArea` auto-scrolls to the latest
  message on mount, so the stage must be tall enough for the whole thread or the
  first message is clipped mid-sentence (620px fits 3 messages).
- `ConversationSidebar` is a fixed 260px — size the stage to 260 or the card is
  mostly empty.
- `BiomeBg` is `position:absolute; inset:0` — needs a sized `position:relative` parent.
- `BiomeToggle` is `position:fixed` — a `transform:translate(0)` wrapper makes it
  the containing block so the pill renders in-card.

## Known render warns

None outstanding. `[FONT_REMOTE]` always prints and is **expected** — the
families come from a Google Fonts `@import` at the top of `colors_and_type.css`.
It is informational, not a missing font.

Four `[GRID_OVERFLOW]` warns were resolved with `cfg.overrides`
(`SiteNav`/`HeroVitals`/`JkaiHeader` → `cardMode: column`; `BiomeToggle` →
`cardMode: single`). They should not recur.

## Environment

- playwright **1.61.1** matches the already-cached `chromium-1228` in
  `~/.cache/ms-playwright/`. A different playwright version will fail with
  `browserType.launch: Executable doesn't exist`.
- Run the converter from the repo root:
  `node .ds-sync/package-build.mjs --config .design-sync/config.json --node-modules ./node_modules --entry ./index.js --out ./ds-bundle`

## Re-sync risks

- **`dtsPropsFor` is hand-maintained and can rot silently.** Nothing checks it
  against the source. If a component gains or renames a prop, the design agent
  gets a stale contract and no error fires. Diff it against the kits'
  destructuring on every sync.
- **`dist/` and `node_modules/` are gitignored** — a fresh clone must run
  `npm install && npm run build` before the converter, or `cssEntry` won't exist
  and the bundle ships with no styles.
- **Fonts are network-fetched at render time.** Nothing is self-hosted; if
  Google Fonts is blocked the whole system falls back to system faces. Sourcing
  self-hosted woff2s (`cfg.extraFonts`) would remove that dependency.
- **The demo pages and the sync now share one source.** Editing
  `ui_kits/*/components.jsx` changes both. Re-check the demo pages render after
  any component edit (serve the repo and load `ui_kits/site/index.html`).
- The kit READMEs and root `README.md` ship as `guidelines/`; `fonts/README.md`
  claims three families but `colors_and_type.css` imports four (DM Mono is the
  brand wordmark face). Minor doc drift in the repo, not a sync problem.
