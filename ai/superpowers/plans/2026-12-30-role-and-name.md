# One role, one experience, one name everywhere (MY-1031)

**Goal:** the tab, the link preview, JSON-LD, `llms.txt` and the page say the same about the
author in all three languages.

No spec: the layout does not change.

The branch starts from `my-1030-projects`: both tasks change the message files and
`llms.txt`.

## Decided by the author

- Role: Fullstack. Names: `ai/decisions/2026-12-29-role-and-name.md`.
- Experience is written as "since 2024", so it does not go out of date.
- The job at Symfio is called Fullstack Developer.
- The texts come from the updated mockup of 2026-12-30: the first screen, "About" and Symfio.
  CRM, feeds, SSR/ISR and API contracts leave the text about Symfio.

## Files

- `seo.constants.ts`: titles, descriptions, `siteName`, `alternateName`, `jobTitle`,
  `knowsAbout`, the name of the site.
- Message files: `greeting`, `name-surname`, `intro-topic`, `about-text`,
  `experience-symfio`.
- `intro.constants.ts`: Fullstack is typed first.
- `experience.constants.ts`: the title of the job and its technologies.
- `public/llms.txt`, `README.md`: the first paragraphs.
- The record about the role: `accepted`, it is built.

Numbers from the mockup (20+ sites, 90+ in Lighthouse) are not used here: the current section
has no place for them, they come with the new one.

## Check

- The built HTML of each language: title, description, JSON-LD and text name one role.
- No Latin letters inside Russian and Ukrainian words.
- 360 and 1440 px, three languages, both themes. The checks of `AGENTS.md` pass.
