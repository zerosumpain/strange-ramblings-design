import { ModelPicker } from 'strange-ramblings-design';

const ground = { background: 'var(--bg)', padding: 24, fontFamily: 'var(--font-body)' };
const noop = () => {};

/** Closed state. Clicking opens the menu of routable models. */
export function Default() {
  return <div style={ground}><ModelPicker model="claude-haiku-4-5" onChange={noop} /></div>;
}

/** The cheap default. */
export function Flash() {
  return <div style={ground}><ModelPicker model="glm-4-flash" onChange={noop} /></div>;
}

/** Cost-routed rather than pinned. */
export function Auto() {
  return <div style={ground}><ModelPicker model="openrouter/auto" onChange={noop} /></div>;
}
