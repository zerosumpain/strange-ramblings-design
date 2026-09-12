import { PageHeader } from 'strange-ramblings-design';

const ground = { background: 'var(--bg)', fontFamily: 'var(--font-body)' };

export function Writing() {
  return <div style={ground}><PageHeader title="writing" /></div>;
}

export function Health() {
  return <div style={ground}><PageHeader title="health" /></div>;
}
