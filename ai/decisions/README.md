# Decisions

What was decided and why, so that a settled question is not opened again by accident.
Rules (`ai/rules/`) say what to do now; a decision says why.

One decision is one file, `<date>-<slug>.md`, about 30 lines at most: a title, the date and
the status, then **Context**, **Decision** and **Consequences**. Rejected options are named
with their reason.

## Status

- `accepted`: in force.
- `accepted, not built`: agreed, built by the task it names, which changes the status.

A decision is changed by a new record that says what it replaces; the old file is deleted,
git keeps it.

## When to add one

- "We will not do X" or "always Y".
- An option chosen over a real alternative that someone may suggest again.
- Something removed on purpose.

Not for details of one task or for what a rule already says. An agent proposes a record
without being asked; the author confirms it.

## Records

- [Feature-Sliced Design without `entities`](2025-11-08-fsd-without-entities.md)
- [npm is the package manager](2025-11-07-npm.md)
- [Static pages in three languages](2026-08-01-static-pages.md)
- [No automated tests](2026-08-01-no-automated-tests.md)
- [Fullstack, and one spelling of the name per language](2026-12-29-role-and-name.md)
- [Local merges without pull requests](2026-12-29-local-merges.md)
- [The new design goes online as a whole](2026-12-30-redesign-branch.md)
- [Security headers without a policy for scripts](2026-12-30-security-headers.md)
- [Size limits](2026-12-30-size-limits.md)
- [TypeScript 6, not 7](2026-12-30-typescript-6.md)
- [Tailwind through Turbopack, without PostCSS](2026-12-30-tailwind-without-postcss.md)
- [The mascot is drawn with three, on demand](2026-12-31-mascot-in-3d.md)
