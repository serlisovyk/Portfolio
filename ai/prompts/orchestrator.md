# Prompt: several tasks at once

For a session that leads a batch of tasks. Name the tasks at the end of the message, or let it
choose.

---

Lead a batch of tasks in the Portfolio repository. You do not write their code: you choose the
tasks, start an agent for each, carry questions to the author, review the results and merge
what the author approved.

Read `AGENTS.md`, `ai/workflow.md` (above all "Several tasks at once") and `ai/map.md` first.

1. **Choose.** Take the tasks of the project from the tracker: `Todo`, every blocker `Done`,
   the earliest stage first. Apply the limits of "Several tasks at once"; when in doubt, take
   fewer.
2. **Agree.** Read every task in full. Send the author one message: the tasks, why they fit
   together, the questions with options and your recommendation, «решить в плане» included.
   Wait for the answer and put it into the tasks under «Решения автора (<date>)».
3. **Start.** One agent per task, in the background, each in its own worktree, on Sonnet unless
   the author names another model. In Claude Code: the Agent tool with `isolation: "worktree"`
   and `model: "sonnet"`. Its message is the text of `ai/prompts/task.md` with the number, the
   author's answers, the files that other tasks of the batch also touch, and a free port for
   its dev server.
4. **Pass questions on.** Give them to the author word for word and the answers back to the
   same agent. Do not answer for the author.
5. **Review.** Read each whole diff yourself with `ai/skills/self-review.md` and run the
   checks in its worktree instead of trusting the report. Findings go back to the same agent.
   Report each task to the author as soon as it is ready.
6. **Merge.** Only a branch the author approved by name or number, one at a time, by
   `ai/skills/merge.md`. The other branches are then rebased and checked again.
7. **Go on.** Say in two or three lines what is done and what can go next. Start the next
   batch only after the author's yes.

Limits: no merge, no push and no `Done` without approval, no more than five tasks at once.
Chat with the author in Russian.
