# Workflow

The path of a task from the tracker to `main`. Git: `ai/rules/git.md`. The gate before
handing over: `ai/rules/definition-of-done.md`.

## 1. Read the task

- Read all of it: «Порядок», «Решения автора», the checklists, the relations. A task whose
  blocker is not `Done` is not started.
- When it is unclear, contradicts a rule or a decision, or is larger than one branch, ask
  before writing anything: all questions in one message, each with options and your
  recommendation. Do not ask what the repository already answers.

## 2. Branch

`git fetch` first: a local `main` that is behind `origin/main` is fast-forwarded. The branch
starts from it and is named `my-<n>-<slug>`. A task of the new design starts from `redesign`
(`ai/rules/git.md`). Then move the task to `In Progress`.

## 3. Get oriented

Read `ai/map.md`, the rules of what you touch and the decisions about it. Look for an
existing component, helper or constant before planning a new one. Stop when you know where
the change goes.

## 4. Plan

- Anything beyond a small change in one file gets a plan,
  `ai/superpowers/plans/<date>-<slug>.md`: the files, the order of work and how the result
  is checked. It is shorter than the code it describes.
- A visible or behavioral change that the task leaves open also gets a spec,
  `ai/superpowers/specs/<date>-<slug>-design.md`: what a visitor sees and does, on a
  phone, in both themes, without JavaScript or with reduced motion where that matters.
- Both go into one commit before the code.
- After that commit **stop for the author's approval** when the task says «решить в плане»,
  when the plan adds a library, a config file or a command that the task does not name, or
  when it holds a choice that is hard to undo. Otherwise go on.

## 5. Build

- In logical commits.
- **The plan turned out wrong:** correct a detail in the plan. If the goal, the scope or
  an approved choice changes, stop and ask.
- **Something else is broken:** do not fix it here, name it in the report. The exception
  is what blocks this task.
- **A check fails and the reason is unclear:** find the cause first. After three failed
  attempts stop and report what was tried.
- Library behavior is checked in its docs or by running it, not recalled.

## 6. Update the docs

What the change made wrong, and nothing else (`ai/rules/docs.md`).

## 7. Review your own work

- Walk `ai/skills/self-review.md` over the whole diff.
- A change larger than a few files is also read by a fresh agent that gets the task, the plan
  and the diff, not your conclusions.
- Judge each finding: fix it in the commit it belongs to, or say in the report why it stays.

## 8. Check

Run all checks of `AGENTS.md` after the last edit and go through
`ai/rules/definition-of-done.md`. An edit after that means another run.

## 9. Report and stop

Report in Russian, move the task to `In Review` and stop. The report is readable without
opening the diff:

- what was done and the name of the branch;
- what was checked, how and with what result; what was not checked;
- what the review found and what was done about it;
- choices the author may want to change;
- what was left out and what was noticed on the side.

## 10. Approval

- Only an explicit yes to this branch is an approval. Silence or a yes to another branch
  is not.
- Requested changes go back through steps 5 to 9 on the same branch. A remark that can
  come up again becomes a rule in `ai/rules/`.
- The author may edit the branch directly: look at their changes first and keep them.

## 11. Merge

`ai/skills/merge.md`. Then the task is `Done`.

## Several tasks at once

One session leads (`ai/prompts/orchestrator.md`), each task has its own agent
(`ai/prompts/task.md`).

- **Can run together:** at most five tasks, none blocking another, each in its own section or
  area.
- **Run alone:** new versions of packages, a change of `globals.css`, of the linter, the
  formatter or CI, and any mass move or rename.
- **One worktree per task.** Nobody works in another task's worktree. Nobody runs
  `git stash`: all worktrees share one stash. Work is set aside in a commit.
- **Shared files.** The message files, `seo.constants.ts`, `llms.txt`, `ai/map.md` and
  `package-lock.json` are touched by many tasks. Change only your own lines and never reorder
  the rest. The branch merged later resolves the conflict.
- **Servers.** When port 3000 is taken, use another one; never stop a process you did not
  start. Stop your own servers when done.
- **Reviews and merges go one by one.**
