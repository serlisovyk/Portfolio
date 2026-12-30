# Tailwind without PostCSS (MY-1036)

**Goal:** one file and one build step less. PostCSS is here only for Tailwind, and the
documentation of Next.js 16.5 replaces it with the loader `@tailwindcss/turbopack`.

The branch starts from `my-1035-packages`: the loader needs the new Next.js.

- `@tailwindcss/postcss` and `postcss.config.mjs` go, `@tailwindcss/turbopack` comes.
- `next.config.ts`: a rule for `*.css` in `turbopack.rules`, as in the documentation.
- `ai/map.md`: the row about the PostCSS config goes. `ai/decisions/`: why the way with Turbopack
  only is fine.

**Check:** the built CSS before and after; both CSS modules; a class changed under `next dev` is
seen without a restart; the checks of `AGENTS.md`.
