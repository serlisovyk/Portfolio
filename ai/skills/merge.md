---
name: merge
description: Bring an approved task branch of this portfolio into main locally. Use only after the author explicitly approved that branch.
---

# Merge a branch

Only after the author's explicit yes to this branch. One branch at a time. A task of the new
design goes into `redesign`: read it instead of `main` in every step (`ai/rules/git.md`).

## 1. Look first

```bash
git fetch
git status -sb
git worktree list
git log --oneline main..my-<n>-<slug>
```

Run `git status` in the checkout that holds the branch and in the main one. Uncommitted
changes may be the author's: ask what to do with them, never discard them. If `origin/main`
is ahead of `main`, fast-forward `main` first; if both have own commits, stop and ask.

## 2. Rebase

In the checkout that holds the branch: `git rebase main`. A branch that was started from
another task branch is moved as `ai/rules/git.md` says, or old versions of commits come back.

- `package-lock.json` is never edited by hand. Resolve `package.json` first, then take the
  lockfile of `main` (during a rebase `--ours` means `main`) and let npm add the rest:

  ```bash
  git checkout --ours package-lock.json
  npm install
  git add package.json package-lock.json
  git -c core.editor=true rebase --continue
  ```

- Lists in the docs and keys in the message files: keep the lines of both sides.
- Code: resolve it only when the meaning is clear; otherwise `git rebase --abort` and ask.

If the rebase brought new commits, run `npm ci` and the checks of `AGENTS.md` again. If code
was changed to resolve a conflict or to pass a check, show the author that difference and wait
for a new yes.

## 3. Fast-forward

In the main checkout:

```bash
git switch main
git merge --ff-only my-<n>-<slug>
```

Run `npm ci` if the lockfile changed, then the checks once on `main`.

## 4. Push

A push deploys the site. Push only if the author agreed to it, never with `--force`. Then wait
for the deployment and for CI, open https://www.serlisovyk.dev and look at what changed.

## 5. Clean up

From the main checkout, after stopping the servers of the branch:

```bash
git -C <path> status --short --ignored
git -c core.longpaths=true worktree remove <path>
git branch -d my-<n>-<slug>
```

- The first two lines only for a branch with a worktree. Removing one deletes ignored files
  without a warning: if there is anything besides generated files and a plain `.env`, ask.
- If git refuses, look at the reason. No `--force` and no `-D`.
- Move the task to `Done` with a comment: the commits, what was decided, what was not checked.
