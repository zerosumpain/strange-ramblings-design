import { ConversationSidebar } from 'strange-ramblings-design';

// .jk-sidebar is a fixed 260px flex child — the stage is sized to it so the
// card is the sidebar, not a sidebar floating in empty space.
const stage = {
  display: 'flex', width: 260, height: 420,
  background: 'var(--bg)', fontFamily: 'var(--font-body)',
};

const conversations = [
  { id: '1', title: 'Workflow engine — self-healing notes', model: 'claude-haiku-4-5', messageCount: 14, source: 'web' as const },
  { id: '2', title: 'Biome particle tuning', model: 'glm-4-flash', messageCount: 6, source: 'web' as const },
  { id: '3', title: 'Ramble: why I stopped using greys', model: 'gpt-5-mini', messageCount: 22, source: 'whatsapp' as const },
  { id: '4', title: 'Home Assistant integration spec', model: 'claude-haiku-4-5', messageCount: 31, source: 'web' as const },
];

const noop = () => {};

/** The thread list with the first conversation selected. */
export function Default() {
  return (
    <div style={stage}>
      <ConversationSidebar
        conversations={conversations}
        activeId="1"
        onSelect={noop}
        onNew={noop}
      />
    </div>
  );
}

/** Empty state — no threads yet. */
export function Empty() {
  return (
    <div style={stage}>
      <ConversationSidebar conversations={[]} onSelect={noop} onNew={noop} />
    </div>
  );
}
