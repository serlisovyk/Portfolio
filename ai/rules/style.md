# Style

## Code

- Readable over clever. One file, one responsibility.
- A comment only for a reason the code can not show.
- `import type` for imports that are only types.
- The `index` of a module names its exports. `export *` is fine in the inner `index`
  files that collect constants or types.
- String constants are `as const` objects or arrays, not enums.

## Names

- `.constants.ts`, `.types.ts`, `.util.ts`, `.hook.ts`, `.module.css`. A component has no
  suffix: `projects-card.tsx`.
- Files and folders are in kebab-case, lists and single values in
  `UPPER_CASE`.

## Styles

- Tailwind utilities for layout and states. A CSS module only for what is clearer outside
  of them, such as keyframes.
- Colors come from the tokens of `globals.css` (`bg-surface`, `text-foreground`), so both
  themes work. No hex values in components.
- `cn` joins conditional classes and resolves conflicts.
- A transition names its element and property. No global transitions: they flash when the
  theme or the language changes.

## Texts

- Texts live in `src/shared/i18n/messages`, with the same keys in every file. Only what is
  the same in every language stays in constants: names of projects and technologies, the
  typed roles, the facts of a job.

Formatting belongs to Prettier (`.prettierrc`).
