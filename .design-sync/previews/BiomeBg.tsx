import { BiomeBg, HeroVitals } from 'strange-ramblings-design';

// .sr-biome-bg is position:absolute; inset:0 — it needs a sized,
// positioned parent to fill.
const stage = {
  position: 'relative' as const, height: 260, overflow: 'hidden',
  background: 'var(--bg)', fontFamily: 'var(--font-body)',
};

/** The drifting particle field on its own. */
export function Particles() {
  return <div style={stage}><BiomeBg on={true} /></div>;
}

/** How it is actually used: behind the hero content. */
export function BehindContent() {
  return (
    <div style={stage}>
      <BiomeBg on={true} />
      <div style={{ position: 'relative', zIndex: 10, padding: 24 }}>
        <HeroVitals />
      </div>
    </div>
  );
}
