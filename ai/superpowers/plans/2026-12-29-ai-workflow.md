# AI workflow: `ai/`, rules and the path of a task (MY-1042)

**Goal:** a new agent session can take a task by its number and bring it to review
without asking how this repository works.

No spec: visitors of the site see no change.

## Now

`AGENTS.md` and five files in `rules/`. They say how to write code. There is no map, no
path of a task, no task template, no gate before handing over, no rules for git and docs.

## Files

| File                              | What happens                                            |
| --------------------------------- | ------------------------------------------------------- |
| `AGENTS.md`                       | Rewritten: project, stack, what to read, limits, checks |
| `CLAUDE.md`                       | New: imports `AGENTS.md`                                |
| `ai/rules/architecture.md`        | Moved, compared with the code                           |
| `ai/rules/style.md`               | Moved, import direction left to `architecture.md`       |
| `ai/rules/scope.md`               | Moved, layers left to `architecture.md`                 |
| `ai/rules/seo-accessibility.md`   | Moved, compared with the code                           |
| `ai/rules/definition-of-done.md`  | New: takes the visual checks of `rules/verification.md` |
| `ai/rules/git.md`                 | New                                                     |
| `ai/rules/docs.md`                | New                                                     |
| `rules/verification.md`           | Deleted: its commands go to "Checks" in `AGENTS.md`     |
| `ai/map.md`                       | New: where things are, what is left out on purpose      |
| `ai/workflow.md`                  | New: from the tracker to `main`                         |
| `ai/task-template.md`             | New, headings in Russian                                |
| `.gitignore`, `eslint.config.mjs` | `.claude/worktrees/` is ignored                         |
| `README.md`                       | The folder structure                                    |

## Choices for the author

1. **Merging: locally, fast-forward, without pull requests.** One author reviews the
   branch anyway and history stays linear. Until now this repository used pull requests;
   going back means changing `ai/rules/git.md` and step 11 of `ai/workflow.md`. A push of
   `main` puts the site online, so it needs a separate yes.
2. **Instructions that Next.js writes for agents: off.** Newer versions add their own
   block to `AGENTS.md`. Its one useful point, reading the docs shipped with the installed
   version, is written there by hand. The switch in `next.config.ts` comes with MY-1035,
   which installs such a version.

`.prettierignore` stays as it is: plans and specs are formatted like any other file.

## Order

1. Move the four files with `git mv`, without edits, so git sees a move.
2. Edit them, add the new files, delete `rules/verification.md`.
3. Ignore worktrees in git and ESLint.
4. `README.md`.

## Check

- Every relative link and every path named in the docs exists.
- `format:check`, `lint` and `build` pass. Until MY-1034 the format check on Windows
  needs `--end-of-line auto`, because the files are checked out with CRLF.
- A fresh agent gets only «возьми MY-1030» and says what it would do up to the plan,
  without changing anything.
