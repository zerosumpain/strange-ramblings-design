import { Composer } from 'strange-ramblings-design';

const ground = { background: 'var(--bg)', fontFamily: 'var(--font-body)' };
const noop = () => {};

/**
 * Message box with the model picker, attach button and send control.
 * Send is disabled until the textarea has content.
 */
export function Default() {
  return (
    <div style={ground}>
      <Composer model="claude-haiku-4-5" onSend={noop} onModelChange={noop} />
    </div>
  );
}
