# Colors, font and sizes of the new design (MY-1048)

**Goal:** the site opens in the colors, the font and the sizes of the mockup in both themes, and
the sections that come next take them from one place.

No spec: the mockup is the spec. Its values are in `src/page.src.html`, `:root` and
`[data-theme=light]`.

## The branch of the new design

- The new design is built in `redesign`, started from `main`, and reaches `main` as a whole.
- A task of stages 4 to 7 is still one branch `my-<n>-<slug>`, started from `redesign`. After the
  author's yes it is rebased and fast-forwarded into `redesign` by `ai/skills/merge.md`.
- What the live site needs meanwhile goes to `main` as before; `redesign` is then rebased on
  `main`. It is the only shared branch that may be pushed with `--force-with-lease`.
- A push of `redesign` builds a preview on Vercel and does not touch the site. It needs the
  author's yes, like any push.
- **Rejected:** every task straight into `main`, because visitors would see a half-new page;
  one branch for all tasks, because nothing could be approved in parts.

## Tokens in `globals.css`

| Token                       | For                                      | Dark                | Light               |
| --------------------------- | ---------------------------------------- | ------------------- | ------------------- |
| `background`                | the page                                 | `#111111`           | `#f5f3ef`           |
| `surface`                   | cards, footer                            | `#1a1a1a`           | `#ffffff`           |
| `surface-strong`            | chips, the chosen item of a switch       | `#242424`           | `#eae6df`           |
| `outline`, `outline-strong` | lines; borders of buttons                | `#313131` `#4a4a4a` | `#dcd7ce` `#b9b3a8` |
| `foreground`                | headings, main text                      | `#f4f2ef`           | `#161412`           |
| `foreground-soft`           | paragraphs                               | `#dedbd6`           | `#2e2a26`           |
| `muted`                     | secondary text                           | `#bab6b0`           | `#534e47`           |
| `brand`                     | lines and dots, never under or as a text | `#ff4f00`           | `#ff4f00`           |
| `primary`                   | orange fill under white text             | `#d64200`           | `#d64200`           |
| `accent`                    | orange text, icons, the focus outline    | `#ff6d30`           | `#ba3900`           |

Two differences from the mockup, both for contrast. The focus outline is `accent`, not `brand`:
`brand` on the light background is 2.97 of the 3 it needs. The light `accent` is `#ba3900`, not
`#bd3a00`: on `surface-strong` that one is 4.48 of 4.5.

- The violet and blue tokens, `.btn-gradient` and the gradient of the typed roles go away.
- Onest is one variable file per alphabet, so `next/font` gets no list of weights. Its variable
  moves from `body` to `html`, where Tailwind reads `--font-sans`.
- Sizes in `rem`, so that the text size of the browser works: `text-hero`, `text-title`,
  `text-lead`, body text 17 px, from `lg` 18 px. `HeadingTag` gives
  all headings one weight, spacing and line height.
- `page-container` (up to 1640 px) and `section-spacing` are utilities.
- One focus outline for every control, `scroll-padding-top` from `--header-height`, and
  `prefers-reduced-motion` turns off animations and transitions of CSS.

Not here: the shape of buttons, chips and the switch (MY-1049), the header (MY-1050), the
animations made with GSAP (they leave with their sections).

## Order

1. `globals.css`, `layout.tsx`: tokens, font, sizes, focus, reduced motion.
2. Components: old tokens, own focus rings and `scroll-mt-*` are replaced; the four old sections
   take `page-container` and `section-spacing`.
3. Docs: a decision «the new design ships as a whole», `ai/rules/git.md`, `ai/rules/style.md`,
   `ai/skills/merge.md`, `ai/map.md`. The limits follow the new sizes: CSS 8 kB, fonts 158 kB.

## Check

- The checks of `AGENTS.md` pass, the pages stay static, sizes are within the limits.
- No old token or violet color is left in `src`.
- Contrast is measured in the browser: text, soft and muted text, white on `primary`, `accent`.
- 360, 768 and 1440 px, both themes, three languages (ґ, є, і, ї in Onest), focus from the
  keyboard, anchors under the header, reduced motion, console without errors.
