// Flattens the design tokens + per-kit stylesheets into one self-contained
// dist/styles.css.
//
// Why inline rather than @import: the design-sync converter copies this file
// verbatim into the published _ds_bundle.css, and rendered designs receive
// only styles.css's transitive @import closure. A relative @import would not
// resolve from the bundle root, so every var(--token) would be undefined.
// (lib/css.mjs copyTokens only ships a token file when it lives in a separate
// npm package — this repo keeps its tokens in-tree, so inlining is the path.)
//
// The Google Fonts @import inside colors_and_type.css stays first in the
// output, which CSS requires of @import rules.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const KITS = ['site', 'jkai'];
const TOKENS_IMPORT = /^@import\s+url\(['"]\.\.\/\.\.\/colors_and_type\.css['"]\);?\s*$/gm;

const read = (...p) => readFileSync(join(root, ...p), 'utf8');

const parts = [
  `/* ======== colors_and_type.css (design tokens) ======== */\n${read('colors_and_type.css')}`,
  ...KITS.map((kit) => {
    const css = read('ui_kits', kit, 'styles.css').replace(TOKENS_IMPORT, '').trimStart();
    return `/* ======== ui_kits/${kit}/styles.css ======== */\n${css}`;
  }),
];

mkdirSync(join(root, 'dist'), { recursive: true });
const out = join(root, 'dist', 'styles.css');
writeFileSync(out, parts.join('\n\n'));
console.log(`build-css: tokens + ${KITS.length} kits -> dist/styles.css (${(readFileSync(out).length / 1024).toFixed(1)} KB)`);
