# Style

## Code

- Readable over clever. One file, one responsibility.
- No comments. A name says what the code does; a reason it can not show goes to the commit or to
  `ai/decisions/`.
- A component file holds the component and nothing else: constants, helpers and hooks have files of
  their own, and so do handlers that do not depend on its state. Markup built in a `map` with more
  than one tag is a component.
- In a component props are destructured first, then come the hooks.
- No type assertions (`value as Type`): annotate the variable or narrow the type with a check.
  `as const` is fine. ESLint checks it.
- No `return a ? b : c`: an `if` with its own `return`, then the plain `return`. ESLint checks it.
- `import type` for imports that are only types.
- An `interface` for the shape of an object, props included; a `type` for unions and types derived
  from a value. What adds fields to a type is an `interface` that extends it, not `Type & { … }`.
  ESLint checks both.
- The `index` of a module names its exports. `export *` is fine in the inner `index`
  files that collect constants or types.
- An `index` that exports a component is `index.tsx`, any other one is `index.ts`.
- String constants are `as const` objects or arrays, not enums.

## Names

- `.constants.ts`, `.types.ts`, `.util.ts`, `.hook.ts`, `.module.css`. A component has no
  suffix: `projects-card.tsx`.
- Files and folders are in kebab-case, lists and single values in
  `UPPER_CASE`.

## Styles

- Styles are Tailwind classes in the markup, no `@apply`. An animation is `--animate-*` with its
  keyframes in `@theme`, a condition used twice is a `@custom-variant`, such as `dark` and `low` (a
  low laptop screen).
- A CSS module is only for what Tailwind has no classes for: anchor positioning, view transitions,
  animations driven by the scroll. Everything else of that component stays in classes.
- Colors come from the tokens of `globals.css` (`bg-surface`, `text-foreground`), so both
  themes work. No hex values in components.
- Orange has three tokens: `primary` is a fill under white text, `accent` is for text and
  icons, `brand` only for lines and dots, its contrast is too low for text.
- A section is `page-container section-spacing`. The large sizes are `text-hero`, `text-title`,
  `text-lead` and `text-subtitle`.
- No raw sizes in a class, such as `text-[1.1rem]` or `mb-[clamp(…)]`: take a step of the Tailwind
  scale, or add a token to `@theme`. No variable either, such as `h-(--name)`: a token gives
  `h-header`. The text size of `body` is inherited, not repeated.
- What a bare tag needs everywhere, such as `summary` without its marker, is in the base layer of
  `globals.css`.
- A heading is `HeadingTag`, the title of a section `SectionHeading`. They share the weight,
  the spacing and the line height.
- The focus outline is one for the whole page, in `globals.css`. A component does not remove or
  redraw it.
- `Link` of `@/shared/i18n` is for pages of this site. A link to another site or a file is
  `ExternalLink`, one inside the page a plain `<a href="#…">`: `Link` would only add JavaScript.
  `ButtonLink` chooses by its `href`.
- Tailwind looks for classes only in `src`, so an example in a doc adds no CSS.
- `cn` joins conditional classes and resolves conflicts.
- A transition names its element and property. No global transitions: they flash when the
  theme or the language changes.

## Texts

- A server component is `async` and takes its texts with `await getTranslations()` from
  `next-intl/server`, a client one with `useTranslations()`. So the call shows where it runs.
- Texts live in `src/shared/i18n/messages`, with the same keys in every file. Only what is
  the same in every language stays in constants: names of projects and technologies, the
  role on the first screen, the facts of a job.

Formatting belongs to Prettier (`.prettierrc`).
