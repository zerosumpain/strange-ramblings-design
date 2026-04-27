# Site UI kit — Strange Ramblings marketing / blog

Recreates the public-facing surface at strangeramblings.com. Source: `src/routes/+page.svelte`, `src/routes/blog/+page.svelte`, `src/lib/components/SiteNav.svelte`, `PageHeader.svelte`, `LiveWalkBanner.svelte`, `BiomeToggle.svelte`, `BiomeCssFallback.svelte`.

## Files
- `index.html` — interactive click-through: home hero → Writing page → back.
- `components.jsx` — `SiteNav`, `PageHeader`, `HeroVitals`, `LiveBanner`, `BiomeCallouts`, `PostList`, `BiomeToggle`, `BiomeBg`, `Footer`.
- `styles.css` — all `.sr-*` styles. Extends `colors_and_type.css`.

## Cut corners
- Biome background is a simple CSS drifting-dot simulation, not WebGL/Three. The real site uses `@threlte/core`. Fine for design mocks.
- No scroll-reveal animations. Fine for static use.
- Metrics (BPM, steps) are hard-coded demo values.
