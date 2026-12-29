# No automated tests

2026-08-01, accepted

## Context

The site has almost no logic: texts, pictures, two switches and animations. What breaks
here is mostly what a person sees: a layout, a text that does not fit, a wrong color.

## Decision

No test framework until the author asks for one. Types, the linter, the build and a look
in the browser are the checks.

- **Unit tests**: they would repeat constants and markup.
- **Browser tests**: they would catch more, at the price of a second tool to maintain.

## Consequences

- The look in the browser from `ai/rules/definition-of-done.md` is not optional.
- When a part with real logic appears, tests are proposed in its plan.
