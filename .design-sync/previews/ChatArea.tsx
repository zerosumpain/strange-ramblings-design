import { ChatArea } from 'strange-ramblings-design';

// ChatArea pins .jk-msgs to the latest message on mount, so the stage is
// tall enough for the whole thread to fit — otherwise the first message is
// clipped mid-sentence in the card.
const stage = {
  display: 'flex', height: 620, background: 'var(--bg)', fontFamily: 'var(--font-body)',
};

const noop = () => {};

const conversation = {
  title: 'Workflow engine — self-healing notes',
  model: 'claude-haiku-4-5',
  source: 'web',
};

const messages = [
  {
    role: 'user' as const,
    content: 'How should I handle node retries when the LLM returns malformed JSON three times in a row?',
  },
  {
    role: 'assistant' as const,
    model: 'claude-haiku-4-5',
    content: "Three options, in order of effort: reduce temperature to 0 on retry and add a 'respond with JSON only' system line; fall back to a stricter model; or bail and surface the raw string to a human-review queue.",
  },
  {
    role: 'user' as const,
    content: "Let's do 1+2 and keep phase 2 as a TODO in the spec.",
  },
];

/** An open thread: header, message history, composer. */
export function Thread() {
  return (
    <div style={stage}>
      <ChatArea
        conversation={conversation}
        messages={messages}
        onSendMessage={noop}
        model="claude-haiku-4-5"
        onModelChange={noop}
      />
    </div>
  );
}

/** Nothing selected — the landing state of the chat pane. */
export function EmptyState() {
  return (
    <div style={stage}>
      <ChatArea
        conversation={null}
        messages={[]}
        onSendMessage={noop}
        model="claude-haiku-4-5"
        onModelChange={noop}
      />
    </div>
  );
}
