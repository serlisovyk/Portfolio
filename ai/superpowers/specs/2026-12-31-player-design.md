# Player with music (MY-1061)

A small player in the left bottom corner. It never starts by itself. The browser makes the
music (Web Audio): five tracks, no files.

## What a visitor sees

- **Collapsed**: a round button. The right bottom corner stays free for the mascot.
- **Playing, hovered or focused from the keyboard**: wider, with the name of the track and,
  while playing, moving bars. A mouse over it on a computer also shows "next" and volume.
- **Open**: a picture of the sound, the position slider with both times, previous, play,
  next, volume and the list of tracks. It fits between the header and the bottom; a low
  screen scrolls it.
- "Обо мне" has a button with headphones that turns the same music on and off.

## Behaviour

- Pause keeps the place. The next track starts by itself, after the last one the first.
- "Previous" within the first 4 seconds goes to the previous track, later to the start.
- A new track or a jump fades in. Volume starts at 55 %. Nothing is kept between visits.
- A hidden tab plays on without stutter.
- A change of language remounts the page: the music stops, the player is collapsed again.
- Escape and a press outside close the list. After Escape the focus is on the button that
  opened it.
- The names and styles of the tracks are translated.
- A screen reader hears the name of the track when it changes.

## Special cases

- **Phone**: collapsed 70 px, playing 250 px. No hover, so volume is in the open player.
- **Reduced motion**: nothing spins, bounces or grows; the bars of the picture stand still.
- **No JavaScript**: the player and the button are hidden.
- **The sound code** loads on the first press. If it does not load, the button goes back
  and the next press tries again.
- The footer has room below, so that the player covers nothing at the end of the page.
