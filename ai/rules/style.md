# Style

## Code

- Readable over clever. One file, one responsibility.
- A comment only for a reason the code can not show.
- `import type` for imports that are only types.
- An `interface` for the shape of an object, props included; a `type` for unions and types derived
  from a value. What adds fields to a type is an `interface` that extends it, not `Type & { … }`.
  ESLint checks both.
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
- Orange has three tokens: `primary` is a fill under white text, `accent` is for text and
  icons, `brand` only for lines and dots, its contrast is too low for text.
- A section is `page-container section-spacing`. The large sizes are `text-hero`, `text-title`,
  `text-lead` and `text-subtitle`.
- No raw sizes in a class, such as `text-[1.1rem]` or `mb-[clamp(…)]`: take a step of the Tailwind
  scale, or add a token to `@theme`. The text size of `body` is inherited, not repeated.
- What a bare tag needs everywhere, such as `summary` without its marker, is in the base layer of
  `globals.css`.
- A heading is `HeadingTag`, the title of a section `SectionHeading`. They share the weight,
  the spacing and the line height.
- The focus outline is one for the whole page, in `globals.css`. A component does not remove or
  redraw it.
- `cn` joins conditional classes and resolves conflicts.
- A transition names its element and property. No global transitions: they flash when the
  theme or the language changes.

## Texts

- Texts live in `src/shared/i18n/messages`, with the same keys in every file. Only what is
  the same in every language stays in constants: names of projects and technologies, the
  typed roles, the facts of a job.

Formatting belongs to Prettier (`.prettierrc`).
