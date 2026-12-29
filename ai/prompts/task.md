# Prompt: one task

For a session, or an agent of the orchestrator, that takes one task. Replace `{ISSUE}` with
the number.

---

Take task MY-{ISSUE} of the Portfolio repository and bring it to review.

1. Read `AGENTS.md` and `ai/workflow.md`, then the task in the tracker with its relations. If
   a blocker is not `Done`, stop and say so. The section «Решения автора» is final.
2. Follow `ai/workflow.md` from step 2 to step 9. If you were given a worktree, work only
   inside it: run `git switch -c my-{ISSUE}-<slug> main` there first, unless a branch
   `my-{ISSUE}-…` already exists and you continue it, then `npm ci`
   and `.env` as in `ai/rules/git.md`.
3. Stop where the workflow says to stop. Send all questions in one message, each with options
   and your recommendation. Do not guess.
4. Finish with the report of step 9, in Russian, and leave the branch unmerged.

Limits:

- Do not merge, do not push, do not mark the task `Done`.
- Do not touch other branches, other worktrees or a process you did not start.
- Report a check as passed only if you ran it and read its output.
