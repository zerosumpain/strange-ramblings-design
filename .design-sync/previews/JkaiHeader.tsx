import { JkaiHeader } from 'strange-ramblings-design';

const ground = { background: 'var(--bg)', fontFamily: 'var(--font-body)' };
const metrics = { conversations: 4, messages: 73, spend: 4.82 };

/** Chat is the current section. */
export function Chat() {
  return <div style={ground}><JkaiHeader metrics={metrics} activeSection="chat" /></div>;
}

/** Intel selected — the counters are unchanged, only the nav state moves. */
export function Intel() {
  return <div style={ground}><JkaiHeader metrics={metrics} activeSection="intel" /></div>;
}

/** A heavier month: four figures of messages, higher spend. */
export function HighVolume() {
  return (
    <div style={ground}>
      <JkaiHeader
        metrics={{ conversations: 38, messages: 4207, spend: 126.4 }}
        activeSection="workflows"
      />
    </div>
  );
}
