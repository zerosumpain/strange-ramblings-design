/* JKAI UI kit — LLM chat hub
 * Sources: src/routes/jkai/+page.svelte, ConversationSidebar, ChatArea, MetricsStrip
 */
const { useState, useRef, useEffect } = React;

export function JkaiHeader({ metrics, activeSection = 'chat', onSection }) {
  const items = [
    { key: 'home', label: 'Home' },
    { key: 'chat', label: 'Chat' },
    { key: 'intel', label: 'Intel' },
    { key: 'builds', label: 'Builds' },
    { key: 'prompts', label: 'Prompts' },
    { key: 'workflows', label: 'Workflows' },
    { key: 'channels', label: 'Channels' },
  ];
  return (
    <header className="jk-header">
      <div className="jk-header-left">
        <h1 className="jk-title">jkai</h1>
        <div className="jk-metrics">
          <span className="jk-metric"><span className="jk-metric-n">{metrics.conversations}</span><span className="jk-metric-k">CHATS</span></span>
          <span className="jk-metric-sep">/</span>
          <span className="jk-metric"><span className="jk-metric-n">{metrics.messages.toLocaleString()}</span><span className="jk-metric-k">MSG</span></span>
          <span className="jk-metric-sep">/</span>
          <span className="jk-metric"><span className="jk-metric-n">${metrics.spend.toFixed(2)}</span><span className="jk-metric-k">SPEND</span></span>
        </div>
      </div>
      <nav className="jk-nav">
        {items.map((it, i) => (
          <a key={it.key} href="#" onClick={(e) => { e.preventDefault(); onSection && onSection(it.key); }}
             className="sr-nav-link"
             data-index={String(i + 1).padStart(2, '0')}
             aria-current={it.key === activeSection ? 'page' : undefined}>
            {it.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export function ConversationSidebar({ conversations, activeId, onSelect, onNew, onDelete }) {
  return (
    <aside className="jk-sidebar">
      <div className="jk-sidebar-head">
        <span className="sr-label" style={{margin:0}}>Conversations</span>
        <button className="jk-new-btn" onClick={onNew} title="New conversation">
          <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 10h12M10 4v12"/></svg>
        </button>
      </div>
      <div className="jk-conv-list">
        {conversations.map(c => (
          <button key={c.id}
            className={`jk-conv-item${c.id === activeId ? ' jk-conv-active' : ''}`}
            onClick={() => onSelect(c.id)}>
            <div className="jk-conv-title">{c.title}</div>
            <div className="jk-conv-meta">
              <span>{c.model}</span>
              <span className="sr-sep">/</span>
              <span>{c.messageCount} msg</span>
            </div>
          </button>
        ))}
      </div>
      <div className="jk-whatsapp">
        <div className="sr-label" style={{margin:'0 0 4px 0', fontSize:9}}>WhatsApp thread</div>
        <div style={{fontFamily:'var(--font-mono)',fontSize:10,color:'var(--text-secondary)'}}>+44 7700 000 000</div>
        <div style={{fontFamily:'var(--font-mono)',fontSize:9,color:'var(--text-ghost)',marginTop:2}}>3 msgs · 2h ago</div>
      </div>
    </aside>
  );
}

export function Message({ role, content, model }) {
  return (
    <div className={`jk-msg jk-msg-${role}`}>
      <div className="jk-msg-meta">
        <span className="jk-msg-role">{role === 'user' ? 'YOU' : 'JKAI'}</span>
        {model && <><span className="sr-sep">/</span><span>{model}</span></>}
      </div>
      <div className="jk-msg-body">{content}</div>
    </div>
  );
}

export function ModelPicker({ model, onChange }) {
  const models = ['glm-4-flash', 'claude-haiku-4-5', 'gpt-5-mini', 'openrouter/auto'];
  const [open, setOpen] = useState(false);
  return (
    <div className="jk-model-picker">
      <button className="jk-model-btn" onClick={() => setOpen(o => !o)}>
        <span className="sr-label" style={{margin:0, fontSize:9}}>MODEL</span>
        <span className="jk-model-name">{model}</span>
        <span style={{opacity:0.4}}>▾</span>
      </button>
      {open && (
        <div className="jk-model-menu">
          {models.map(m => (
            <button key={m} className={`jk-model-opt${m === model ? ' jk-model-opt-active' : ''}`}
              onClick={() => { onChange(m); setOpen(false); }}>{m}</button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Composer({ onSend, model, onModelChange }) {
  const [value, setValue] = useState('');
  const ta = useRef(null);

  const send = () => {
    if (!value.trim()) return;
    onSend(value.trim());
    setValue('');
    if (ta.current) ta.current.style.height = 'auto';
  };

  return (
    <div className="jk-composer">
      <div className="jk-composer-top">
        <ModelPicker model={model} onChange={onModelChange} />
        <div style={{flex: 1}}></div>
        <button className="jk-icon-btn" title="Attach"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M13 7.5L7.5 13a2 2 0 002.8 2.8l6.2-6.2a4 4 0 10-5.6-5.6L4.7 10.3a6 6 0 108.5 8.5l5-5"/></svg></button>
      </div>
      <textarea
        ref={ta}
        className="jk-textarea"
        placeholder="Message JKAI..."
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          e.target.style.height = 'auto';
          e.target.style.height = Math.min(e.target.scrollHeight, 200) + 'px';
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
        }}
      />
      <div className="jk-composer-bottom">
        <span className="sr-label" style={{margin:0, fontSize:9}}>⏎ to send · ⇧⏎ for newline</span>
        <button className="jk-send-btn" onClick={send} disabled={!value.trim()}>
          SEND
          <svg width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 10h12M10 4l6 6-6 6"/></svg>
        </button>
      </div>
    </div>
  );
}

export function ChatArea({ conversation, messages, onSendMessage, model, onModelChange }) {
  const scrollRef = useRef(null);
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages.length]);

  if (!conversation) {
    return (
      <div className="jk-empty">
        <div className="jk-empty-inner">
          <p className="sr-label" style={{margin:0}}>No conversation selected</p>
          <h2 className="jk-empty-title">pick a thread.<br/>or start a new one.</h2>
          <p style={{fontSize:14, color:'var(--text-secondary)', maxWidth:360, lineHeight:1.55, margin:'16px 0 0 0'}}>
            JKAI is my personal LLM orchestrator. Conversations live here; prompts, workflows, and channels live in the tabs above.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="jk-chat">
      <div className="jk-chat-head">
        <div>
          <div className="jk-chat-title">{conversation.title}</div>
          <div className="jk-chat-submeta">
            <span>{conversation.model}</span>
            <span className="sr-sep">/</span>
            <span>{messages.length} messages</span>
            <span className="sr-sep">/</span>
            <span>{conversation.source}</span>
          </div>
        </div>
      </div>
      <div className="jk-msgs" ref={scrollRef}>
        {messages.map((m, i) => <Message key={i} {...m} />)}
      </div>
      <Composer onSend={onSendMessage} model={model} onModelChange={onModelChange} />
    </div>
  );
}

Object.assign(window, {
  JkaiHeader, ConversationSidebar, ChatArea, Message, Composer, ModelPicker,
});
