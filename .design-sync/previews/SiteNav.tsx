import { SiteNav } from 'strange-ramblings-design';

const ground = { background: 'var(--bg)', padding: 24, fontFamily: 'var(--font-body)' };

/** Compact bar — 'sr' monogram, Home dropped, used on every inner page. */
export function Compact() {
  return <div style={ground}><SiteNav active="writing" variant="compact" /></div>;
}

/** Hero bar — full wordmark and the Home link, used on the landing page. */
export function Hero() {
  return <div style={ground}><SiteNav active="" variant="hero" /></div>;
}

/** The active item is underlined via aria-current. */
export function ActiveHealth() {
  return <div style={ground}><SiteNav active="health" variant="compact" /></div>;
}
