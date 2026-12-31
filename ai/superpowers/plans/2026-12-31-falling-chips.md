# Falling chips (MY-1059)

**Goal:** the chips of the Stack fall into one pile and can be thrown. Markup, cards, groups
and texts stay; physics only moves the same buttons with `transform`.

- The chips stay in their wrapped list, so the height of the pile comes from the layout plus
  the gap above it, set in CSS. Nothing moves when the script starts.
- `globals.css`: a `physics` variant (scripts run, motion is not reduced) and
  `--animate-reveal`, which shows the list again when the script never arrives. Outside the
  variant the list looks as before.
- `lib/utils`: the simulation in pure files (body, collision, step: a chip is a stick with
  round ends, Verlet, 7 passes), then the view, the loop with a fixed step, the pointer and
  `createPile`, which joins them. `lib/hooks/pile.hook.ts` connects it with React.
- The walls and the floor are data given to the simulation, so that MY-1063 can give others.
- A chip of another group leaves the flow and falls through the floor; the pile
  gets the height of the chosen chips, so that they stay on the screen of a phone.
- In the unfolded pile of a phone, taller than the screen, a vertical swipe over a chip
  scrolls the page and a horizontal one drags the chip.
- The card is anchored to an unrotated box that follows the chosen chip: anchor positioning
  does not see `transform`.
- «Shake» and «Drop again» beside the switch of groups.

**Check:** the checks of `AGENTS.md`; 360, 768 and 1440 px, both themes, three languages,
mouse, touch, keyboard, reduced motion, no JavaScript, Chrome, WebKit, Firefox; animation
frames are counted at rest, off the screen and in a hidden tab.
