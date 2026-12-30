# Rules of code from the review of the sections (MY-1058)

**Goal:** what the author asked for in every branch of the sections is done once, below them.

- `shared/ui`: named exports and one index.
- `ExternalLink` holds `target` and `rel`. `ButtonLink` uses it, except for `#` and `mailto:`,
  which stay in the same tab.
- `BulletList`: experience and projects both need it.
- The token `--spacing-header` in place of `--header-height`, so that a class is `h-header`.
- `about` takes its texts with `getTranslations`; comments go from the code.
- Tailwind reads only `src`: it took the examples of classes in `ai/` for real ones.
- `ai/rules/`: the same as rules.

The sections move onto this branch and are changed in their own branches.

**Check:** the checks of `AGENTS.md`; JavaScript does not grow from the common index; the page
looks and works as before.
