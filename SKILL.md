---
name: strange-ramblings-design
description: Use this skill to generate well-branded interfaces and assets for Strange Ramblings (John Kelly's personal site and JKAI LLM hub), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick orientation

- **Brand:** Strange Ramblings — warm-brutalist, cream + burnt orange, grain-textured, text-forward.
- **Core files:** `README.md` (full guidelines), `colors_and_type.css` (drop-in tokens), `preview/` (specimen cards), `ui_kits/site/` (marketing), `ui_kits/jkai/` (LLM chat hub), `assets/` (logos).
- **Two type voices:** `.display` (Archivo Black UPPERCASE, hero numerals + section callouts) **and** `.brand` / `.brand--mono` (DM Mono lowercase with orange `>`, used for the wordmark and product chrome). Plus `.label` (JetBrains Mono tracking 0.15em) and DM Sans body.
- **Must-use:** `.accent-strip` (3px orange left border), `.card` (2px border, no radius), grain overlay on `body::after`.
- **Must-avoid:** emoji, drop shadows, gradients outside the biome, rounded-8-to-16 corners, Inter/Roboto fonts, greys.
