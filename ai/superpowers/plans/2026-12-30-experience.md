# Experience section of the new design (MY-1052)

**Goal:** show what was done at Symfio: a logo riding a line, the job facts, a lead, three numbers
and seven topics.

No spec: the look comes from `#exp` of the mockup, the texts from its `src/app.js`.

## Files

- `widgets/experience/lib`: `constants` (the list of jobs), `types`, `components` for a job and its parts, with CSS
  modules; `experience.tsx` only maps the jobs.
- Messages: a namespace `experience`; `common.experience-symfio` goes.
- `public/companies`: the mark cut out of the wordmark replaces it.
- `app/[locale]/page.tsx`: `overflow-hidden` becomes `overflow-clip`, else nothing sticks.

## Choices

- No script: the logo rides by `position: sticky`, the ring and the trail fill by a CSS view
  timeline. Without support they stay grey, with reduced motion the logo stands still too.
- Three columns from `lg`; below it the line is narrow and the facts do not stick.
- The company name links to its site, as the logo did before.

## Check

Checks of `AGENTS.md`; browser at 360, 768, 1440 px, both themes, three languages, keyboard,
reduced motion, no console errors, no horizontal scroll.
