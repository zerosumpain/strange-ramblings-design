import { HeroVitals } from 'strange-ramblings-design';

const ground = { background: 'var(--bg)', padding: 32, fontFamily: 'var(--font-body)' };

/** Default resting state. */
export function Default() {
  return <div style={ground}><HeroVitals /></div>;
}

/** Mid-run: high pulse, high step count, warm and clear. */
export function Active() {
  return (
    <div style={ground}>
      <HeroVitals pulse={148} temp={19} steps={14206} condition="SUNNY" />
    </div>
  );
}

/** Cold morning, barely moving. */
export function Resting() {
  return (
    <div style={ground}>
      <HeroVitals pulse={54} temp={3} steps={412} condition="FROST" />
    </div>
  );
}
