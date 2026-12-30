# Resume and the new email (MY-1045)

**Goal:** "My resume" opens the CV, and the site shows the same email as the CV.

No spec: the buttons keep their look and text, the task says what they open.

## Files

- `public/Serhii-Lisovyk-CV.pdf`: the CV, one page in English. It is built outside of the
  repository, only the result lies here.
- `src/shared/constants/personal.constants.ts`: the new email and the path of the CV. The
  contacts and JSON-LD read the email from here.
- `src/shared/ui/button`: with `href` it renders a link that opens in a new tab. The look
  stays in one place, and a link stays a link for the keyboard and for screen readers.
- `src/widgets/intro`, `src/widgets/about`: both buttons get the `href`.
- `public/llms.txt`: the email and a link to the CV.
- `ai/map.md`: `public/` now holds the CV.

## Check

- The checks of `AGENTS.md` pass, every page stays static.
- In the browser, in three languages, both themes, at 360, 768 and 1440 px: both links open
  the PDF, focus is visible, "Show more" in the skills still works.
- The old address is nowhere in `src` and `public`.
