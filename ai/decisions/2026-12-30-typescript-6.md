# TypeScript 6, not 7

2026-12-30, accepted

## Context

The author wants every package at its newest version, and TypeScript 7 is out. The site builds
with it, but the linter stops: `typescript-eslint does not support TS 7.0`. Both
`typescript-eslint` 8.79 and `eslint-config-next` 16.5 ask for a version below 6.1.

## Decision

TypeScript stays at the newest 6.0.

- **TypeScript 7 without the linter**: a faster check of types costs the rules of Next.js, React
  and accessibility.
- **Both versions side by side**: two compilers may disagree, and the project is small enough
  for the old one.

## Consequences

- `npm outdated` shows TypeScript until `typescript-eslint` accepts the seventh. Then it is
  updated and this record is deleted.
- `@types/node` stays at 24 too: it follows the version of Node.js in `package.json`.
