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
starts from it and is named `my-<n>-<slug>`. Then move the task to `In Progress`.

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

Read `git diff main...HEAD` from the first line to the last, as if someone else wrote it.
A change larger than a few files is also read by a fresh agent that gets the task, the plan
and the diff, not your conclusions. Fix a finding in the commit it belongs to, or name it
in the report with the reason why it stays.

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

1. Rebase the branch on `main` and run the checks again if that brought new commits.
2. `git switch main`, then `git merge --ff-only my-<n>-<slug>`.
3. Push only if the author agreed to it: a push deploys the site. Then open the site and
   look at what changed.
4. Delete the branch with `git branch -d` and its worktree, if it had one.
5. Move the task to `Done` with a comment: the commits, what was decided, what was not
   checked.
