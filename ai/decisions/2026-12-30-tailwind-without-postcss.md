# Tailwind through Turbopack, without PostCSS

2026-12-30, accepted

## Context

PostCSS was in the project only to run Tailwind. Since Next.js 16.5 its documentation connects
Tailwind to Turbopack with the loader `@tailwindcss/turbopack`.

## Decision

The loader is a rule in `next.config.ts`. There is no `postcss.config.mjs`.

- **Keep `@tailwindcss/postcss`**: one more file and package for the same CSS. The built files
  of both ways are equal byte for byte.

## Consequences

- It works only with Turbopack. A build with `--webpack` would have no styles; the project does
  not use one.
- A PostCSS plugin, if one is ever needed, brings the config file back.
