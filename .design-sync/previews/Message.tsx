import { Message } from 'strange-ramblings-design';

const ground = {
  background: 'var(--bg)', padding: 24, display: 'flex', flexDirection: 'column' as const,
  gap: 20, fontFamily: 'var(--font-body)',
};

/** A question from the owner — right-aligned. */
export function User() {
  return (
    <div style={ground}>
      <Message
        role="user"
        content="How should I handle node retries when the LLM returns malformed JSON three times in a row?"
      />
    </div>
  );
}

/** A reply, tagged with the model that produced it. */
export function Assistant() {
  return (
    <div style={ground}>
      <Message
        role="assistant"
        model="claude-haiku-4-5"
        content="Three options, in order of effort: reduce temperature to 0 on retry and add a 'respond with JSON only' system line; fall back to a stricter model; or bail and surface the raw string to a human-review queue."
      />
    </div>
  );
}

/** The pair as it appears in a thread. */
export function Exchange() {
  return (
    <div style={ground}>
      <Message role="user" content="Particles feel too laggy when pulse is low. Minimum drift speed?" />
      <Message
        role="assistant"
        model="glm-4-flash"
        content="Try clamping the velocity magnitude to min 0.12 px/frame. That keeps motion visible even at 50 bpm."
      />
    </div>
  );
}
