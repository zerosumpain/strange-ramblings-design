/* globals React */
const { useState } = React;

export function SiteNav({ active = 'writing', variant = 'compact' }) {
  const items = [
    { key: 'home', label: 'Home', href: '#' },
    { key: 'projects', label: 'Projects', href: '#' },
    { key: 'writing', label: 'Writing', href: '#' },
    { key: 'health', label: 'Health', href: '#' },
    { key: 'live', label: 'Live', href: '#' },
    { key: 'jkai', label: 'jkai', href: '#' },
  ];
  const display = variant === 'hero' ? items : items.filter(i => i.key !== 'home');
  return (
    <div className="sr-nav-wrap" data-variant={variant}>
      <a href="#" className="sr-brand">
        {variant === 'hero' ? 'strange ramblings' : 'sr'}
      </a>
      <nav className="sr-nav">
        {display.map((it, i) => (
          <a key={it.key} href={it.href}
             className="sr-nav-link"
             data-index={String(i + 1).padStart(2, '0')}
             aria-current={it.key === active ? 'page' : undefined}>
            {it.label}
          </a>
        ))}
      </nav>
    </div>
  );
}

export function PageHeader({ title }) {
  return (
    <header className="sr-site-nav-bar">
      <h1 className="sr-page-title">{title}</h1>
      <SiteNav active="" variant="compact" />
    </header>
  );
}

export function LiveBanner() {
  return (
    <a href="#" className="sr-live-banner">
      <span className="sr-live-dot"></span>
      <span className="sr-live-text">LIVE</span>
      <span className="sr-sep">/</span>
      <span className="sr-detail">Hampstead Heath</span>
      <span className="sr-sep">/</span>
      <span className="sr-detail">4.2 km</span>
      <span className="sr-sep">/</span>
      <span className="sr-detail">1h 12m</span>
      <span className="sr-sep">/</span>
      <span className="sr-detail">+84m</span>
      <span className="sr-arrow">→</span>
    </a>
  );
}

export function HeroVitals({ pulse = 78, temp = 12, steps = 8243, condition = 'CLEAR' }) {
  return (
    <div className="sr-hero-grid">
      <div className="sr-vitals">
        <p className="sr-bpm">{pulse}</p>
        <p className="sr-label sr-right">BPM&ensp;/&ensp;{steps.toLocaleString()} STEPS</p>
        <p className="sr-label sr-right">{temp}°C&ensp;/&ensp;{condition}</p>
      </div>
      <div className="sr-accent-strip sr-explainer">
        <p className="sr-intro">I'm John Kelly and these are my vitals, right now.</p>
        <p className="sr-intro-sub">
          The pulsing background is my heart rate. You can toggle it off if it's distracting (bottom right). Weather is what I am experiencing where I am right now. This site is a place to blog, experiment, and share.
        </p>
      </div>
    </div>
  );
}

export function BiomeCallouts() {
  const items = [
    { title: 'PULSE', body: 'When my heart rate rises, the particles quicken. Each beat pulses through the field.' },
    { title: 'WEATHER', body: "When it rains outside, it rains here too. Wind direction and speed drive particle drift." },
    { title: 'RECOVERY', body: 'Colour intensity tracks recovery score. Higher recovery means more vivid particles.' },
  ];
  return (
    <div className="sr-callout-grid">
      {items.map(it => (
        <div key={it.title} className="sr-accent-strip">
          <p className="sr-callout-title">{it.title}</p>
          <p className="sr-callout-body">{it.body}</p>
        </div>
      ))}
    </div>
  );
}

export function PostList({ posts }) {
  return (
    <div className="sr-post-list">
      {posts.map((p, i) => (
        <a key={i} href="#" className="sr-post-row">
          <span className="sr-post-title">{p.title}</span>
          <span className="sr-post-date">{p.date}</span>
        </a>
      ))}
      <div className="sr-divider-cap"></div>
    </div>
  );
}

export function BiomeToggle({ on, onToggle }) {
  return (
    <button className="sr-biome-toggle" onClick={onToggle}>
      <span>BIOME {on ? 'ON' : 'OFF'}</span>
      <span>{on ? '◉' : '○'}</span>
    </button>
  );
}

export function Footer() {
  return (
    <footer className="sr-footer">
      <p className="sr-footer-mark">strange ramblings</p>
      <div className="sr-footer-links">
        <a href="#" className="sr-nav-link">GitHub</a>
        <a href="#" className="sr-nav-link">Email</a>
        <a href="#" className="sr-nav-link">Health</a>
        <a href="#" className="sr-nav-link">Admin</a>
      </div>
    </footer>
  );
}

/* Simple CSS-only biome — radial gradient + drifting particles (no three) */
export function BiomeBg({ on }) {
  if (!on) return null;
  const dots = Array.from({ length: 40 }, (_, i) => {
    const style = {
      left: `${(i * 37) % 100}%`,
      top: `${(i * 53) % 100}%`,
      width: `${3 + (i % 4)}px`,
      height: `${3 + (i % 4)}px`,
      animationDelay: `${(i * 0.23) % 3}s`,
    };
    return <span key={i} className="sr-biome-dot" style={style} />;
  });
  return <div className="sr-biome-bg">{dots}</div>;
}

Object.assign(window, {
  SiteNav, PageHeader, LiveBanner, HeroVitals, BiomeCallouts,
  PostList, BiomeToggle, Footer, BiomeBg,
});
