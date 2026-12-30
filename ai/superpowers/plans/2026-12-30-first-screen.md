# MY-1051: first screen with the round photo

## Files

- `widgets/intro`: new markup after the mockup in Tailwind classes, tokens in `globals.css` for
  the geometry and the line around the photo; `kyiv-clock` with its hook and helper for Kyiv time.
- `features/socials`: a `className` prop, for the column beside the photo.
- Messages: the namespace `intro`; the old keys of the first screen leave `common`.
- `shared/ui/text-type`: deleted, the typed roles have no other user.
- `ai/map.md` and the rules that mention the typed roles.

## Order

1. The new first screen with its texts.
2. Delete `text-type` and fix the docs.

## Check

Checks of `AGENTS.md`; in the browser 1440x900, 1366x700, 768, 360x780, both themes, three
languages, keyboard, reduced motion, no JavaScript, console, no horizontal scroll, layout shift.
