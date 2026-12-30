# Pet projects: detailed view and cards (MY-1053)

**Goal:** a visitor browses the three projects as cards or opens one and reads what it does and
how it is built. One picture per project; the gallery is MY-1057.

## Choices

- **Projects are ARIA tabs**, not `aria-pressed` buttons: each one shows a panel of its own, and
  a screen reader then says "tab, selected, 1 of 3" and reaches the panel. It costs arrow keys
  and a roving `tabindex`. The view switch stays `SegmentedControl`: it changes the look, not the
  content.
- **Only the switcher is a client component.** Panels and cards are rendered on the server and
  passed to it, so all texts are in the HTML. «Подробнее» is a plain button in a card, the
  switcher hears its click on the grid.
- **The view changes with `startViewTransition`** and `flushSync`; the picture of the chosen
  project has one name in both views and moves between them. Without the API or with reduced
  motion the change is immediate.

## Files

- `widgets/projects`: a switcher, a details panel, a picture shared with the card, the card with a
  stretched link; constants and types.
- Message files: a namespace `projects` with the texts of the mockup; the project keys and `pet`
  leave `common`.

## Check

- Tabs and switch by keyboard, `aria-selected` and `aria-pressed`, all texts in the HTML.
- 360, 768, 1440 px, both themes, three languages, reduced motion, console.
- The checks of `AGENTS.md`.
