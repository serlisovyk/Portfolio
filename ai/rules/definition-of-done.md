# Definition of done

Gone through point by point before a branch is handed over. A point that does not apply
is skipped, not marked as done.

## The task

- Every point of «Готово когда» was seen working, not concluded from the code.
- Nothing outside the task was changed.

## Code

- It follows the rules of its area in `ai/rules/`.
- Nothing is left behind: dead code, unused exports, dependencies, texts and pictures,
  debug output.
- No second copy of something that already exists in the repository.
- A new dependency is in the stack of `AGENTS.md` or was approved.

## The page

When the change can be seen, look at it in the browser:

- at 360, 768 and 1440 px, without horizontal scroll;
- in both themes and all three languages: the longest text must fit;
- by mouse and by keyboard;
- without errors in the console, hydration warnings included.

## Docs

- Everything the change made wrong is corrected, links work.

## Checks

- Every check of `AGENTS.md` ran after the last edit and passed. Its output was read.
- What could not be checked is named in the report.
