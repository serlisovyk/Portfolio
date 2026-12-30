# The new design goes online as a whole

2026-12-30, accepted

## Context

The new design changes every section. It takes many tasks, and `main` is what visitors see.

## Decision

The new design is built in the branch `redesign`. Its tasks are approved one by one and merged
there. When the last one is done, `redesign` goes to `main` at once.

- **Each task straight into `main`**: visitors would see a page that is half old and half new.
- **One branch for all tasks**: the author could only approve everything together.

## Consequences

- A push of `redesign` gives a preview on Vercel, the site stays as it is.
- A fix that the live site needs goes to `main`, then `redesign` is rebased on it.
- After the launch the branch is deleted, and so are the lines about it in `ai/rules/git.md`,
  `ai/workflow.md` and `ai/skills/merge.md`.
