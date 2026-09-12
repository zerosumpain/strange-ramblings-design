import { BiomeToggle } from 'strange-ramblings-design';

// .sr-biome-toggle is position:fixed (it sits in the page corner). A
// transformed wrapper becomes its containing block, so it renders inside the
// card instead of pinning to the viewport.
const ground = {
  background: 'var(--bg)', padding: 24, height: 96, position: 'relative' as const,
  transform: 'translate(0)', fontFamily: 'var(--font-body)',
};

export function On() {
  return <div style={ground}><BiomeToggle on={true} onToggle={() => {}} /></div>;
}

export function Off() {
  return <div style={ground}><BiomeToggle on={false} onToggle={() => {}} /></div>;
}
