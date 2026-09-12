import { BiomeCallouts } from 'strange-ramblings-design';

const ground = { background: 'var(--bg)', padding: 32, fontFamily: 'var(--font-body)' };

/** Three accent-strip callouts explaining what drives the biome. */
export function Default() {
  return <div style={ground}><BiomeCallouts /></div>;
}
