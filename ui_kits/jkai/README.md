# JKAI UI kit — LLM chat hub

Recreates the `/jkai` chat surface. Source: `src/routes/jkai/+page.svelte`, `ConversationSidebar.svelte`, `ChatArea.svelte`, `MetricsStrip.svelte`.

## Files
- `index.html` — working click-through: pick conversation, send a message, switch models, create new chat.
- `components.jsx` — `JkaiHeader`, `ConversationSidebar`, `ChatArea`, `Message`, `Composer`, `ModelPicker`.
- `styles.css` — all `.jk-*` styles. Extends `colors_and_type.css`.

## Cut corners
- No real LLM calls — assistant replies are hard-coded placeholder text.
- Intel / Builds / Prompts / Workflows / Channels tabs exist in the nav but show the same chat view (UI-kit scope is the chat surface).
- Model list is fixed (glm / claude / gpt-5 / openrouter). Real app pulls from OpenRouter config.
- No auth, no WhatsApp thread continuation.
