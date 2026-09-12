import { Footer } from 'strange-ramblings-design';

const ground = { background: 'var(--bg)', fontFamily: 'var(--font-body)' };

/** Site footer — wordmark plus the four standing links. */
export function Default() {
  return <div style={ground}><Footer /></div>;
}
