# Prompts

The first message of an agent session. Copy the text below the line `---` and fill in the
placeholders.

- [`task.md`](task.md): one task from start to review. Placeholder: `{ISSUE}`.
- [`orchestrator.md`](orchestrator.md): several tasks at once, each done by its own agent.

A prompt points to the docs and does not repeat them, so a change of the workflow rarely
changes a prompt.
