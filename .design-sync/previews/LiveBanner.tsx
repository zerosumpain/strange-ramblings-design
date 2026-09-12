import { LiveBanner } from 'strange-ramblings-design';

const ground = {
  background: 'var(--bg)', padding: 32, fontFamily: 'var(--font-body)', textAlign: 'center' as const,
};

/** Live activity strip — pulsing dot, then route, distance, duration, ascent. */
export function Default() {
  return <div style={ground}><LiveBanner /></div>;
}
