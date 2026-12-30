# Git

## Branches

- One task is one branch, `my-<n>-<slug>`: the task id in lower case and a short English
  slug. The name that Linear suggests is not used.
- While another task branch is checked out, a new task gets its own worktree, which git
  and ESLint ignore:

  ```bash
  git worktree add .claude/worktrees/my-<n>-<slug> -b my-<n>-<slug> main
  ```

  Run `npm ci` inside it and create `.env` with a real address, for example
  `NEXT_PUBLIC_SITE_URL='http://localhost:3000'`: git does not copy it. Next.js then warns
  that it took the main folder for the root of the project. That is harmless here, the
  config is not changed for it.

- A task that needs another one starts after that one is merged. If it was started from its
  branch anyway, note the tip of the parent before the parent is rewritten, then move only
  the own commits: `git rebase --onto <parent> <old tip of the parent>`.

### The new design

Until the new design is online, its tasks live in the branch `redesign`:
[why](../decisions/2026-12-30-redesign-branch.md).

- A task of the milestones 4 to 7 starts from `redesign` and is merged into it. In every
  command of `ai/` read `redesign` instead of `main`.
- When `main` moves on, `redesign` is rebased on it. No task branch is open at that moment.
- A push of `redesign` builds a preview on Vercel, not the site, and needs the author's yes.
  Look at the change there. After a rebase it is pushed with `--force-with-lease`.

## Commits

- Conventional Commits in English, without a scope: `feat:`, `fix:`, `refactor:`,
  `perf:`, `docs:`, `build:`, `ci:`, `chore:`. The subject says what changed, never
  `updates` or `changes`.
- One commit is one logical step that builds. A move, new behavior and the removal of old
  code are separate commits.
- The plan comes first in its own commit.
- Read `git status` and `git diff` before each commit. Nothing unrelated goes in.
- An agent ends the message with an empty line and
  `Co-Authored-By: Claude <model> <noreply@anthropic.com>`, naming the model it runs on.
- Before a commit a hook runs ESLint and Prettier on its files and fixes what it can. It does
  not check types or the build. It is never skipped with `--no-verify`: fix what it reports.

## Fixes

A branch reads as if it had been done right the first time. A fix after a review goes
into the commit that introduced the problem:

```bash
git commit --fixup=<commit>
git -c sequence.editor=: rebase --autosquash main
```

Only a task branch is rewritten, never `main`; `redesign` only by a rebase on `main`.

## `main`

- Merges are local: rebase, then fast-forward (`ai/skills/merge.md`). History stays
  linear; no pull requests.
- `main` is never force-pushed. A push deploys the site, so it waits for the author's yes.
