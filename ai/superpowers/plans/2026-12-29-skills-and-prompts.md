# Skills, prompts and the README section (MY-1044)

**Goal:** the steps that repeat are started by a name or by a ready message, and a visitor of
the repository sees how the author works with AI.

No spec: visitors of the site see no change.

## Files

- `ai/skills/README.md`, `merge.md`, `self-review.md`: the playbooks. Steps 7 and 11 of
  `ai/workflow.md` point to them and keep no copy.
- `.claude/skills/<name>/SKILL.md`: the same name and description and one line that points
  to the playbook, so Claude Code lists it.
- `ai/prompts/README.md`, `task.md`, `orchestrator.md`: the first message of a session, for
  one task and for several.
- `ai/workflow.md`: "Several tasks at once", which the orchestrator needs.
- `README.md`: the section "AI Workflow".
- `.gitignore`: `.claude/settings.local.json`.
- `AGENTS.md`, `ai/map.md`: a pointer each.

A playbook for a section of the page is not written yet: it comes with the first section of
the new design, when there is an example that works.

## Check

- Links work, the checks of `AGENTS.md` pass.
- A fresh session of Claude Code lists `merge` and `self-review`.
- `self-review` is run on the branches of this stage. `merge` runs for the first time when
  the author approves them.
