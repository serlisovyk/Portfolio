# Architecture

A compact Feature-Sliced Design. Where each thing lies: `ai/map.md`.

## Layers

- `app`: routes, layout, global styles, metadata, sitemap, robots.
- `widgets`: sections of the page, one folder each.
- `features`: controls a visitor uses that a section or the header places.
- `shared`: everything without knowledge of the page: UI primitives, languages, theme,
  settings, constants, types, helpers.

There is no `entities` layer:
[why](../decisions/2025-11-08-fsd-without-entities.md).

## Boundaries

- Imports go one way: `app -> widgets -> features -> shared`. A module does not import
  another one of its own layer, except inside `shared`.
- From outside, a module is imported through its `index` file: `@/widgets/header`, not
  `@/widgets/header/lib/header`. Inside a module imports are relative.
- `shared/ui` has one index with named exports: `import { Button, Tags } from '@/shared/ui'`.
- `src/app/[locale]/page.tsx` only composes widgets.
- Metadata and JSON-LD are set in `src/app/[locale]/layout.tsx` from the constants of
  `shared`.

## A module

- `index.tsx` exports what others may use; the rest lies in `lib/`.
- `lib/` holds the main component and, when they exist, `components/`, `constants/`,
  `types/`, `hooks/`. A small primitive in `shared/ui` may do without `lib/`.
- A helper, type or constant starts next to its only user. It moves to `shared` when a
  second module needs it.

## Rendering

- Every page is static. Keep `generateStaticParams`, `dynamicParams = false` and
  `setRequestLocale`: without the last one next-intl makes the route dynamic.
- Components are server components. `'use client'` goes on the smallest part that needs
  state, effects or browser APIs, not on a whole section.
- Never read `window` or the current theme while rendering: the server does not know them.

## Settings

- Environment variables are read and checked with Zod in `src/shared/config`, nowhere
  else.
- `NEXT_PUBLIC_SITE_URL` is the only source of the site address, through `SITE_URL_ENV`.
  It is never taken from `window`.
- The list of languages lives in `src/shared/i18n`. Nothing copies it.
