# Size limits a little above the size of today

2026-12-30, accepted

## Context

The new design brings a mascot, a player and more motion. Without a limit nobody notices how
the page grows.

## Decision

`npm run size` measures the build and fails above a limit. Every limit in `.size-limit.js` is
the size on the day it was set plus less than a tenth: small updates pass, a new library does
not.

- JavaScript and CSS are counted after gzip, fonts, pictures and the CV as they are.
- All JavaScript of the build counts, also what loads later. A part that loads on demand and is
  large gets a limit of its own, so that it does not hide the growth of the page. 3D is such a
  part: the config finds the chunks with `three` by a word inside them, leaves them out of the
  JavaScript of the page and fails when it finds none. The model and the picture of the mascot
  have limits of their own too.
- **A limit for the first load only**: Turbopack names its files by hash, so a list of them would
  break with every build.

## Consequences

- A limit is raised in the task that needs it, and the report says what the visitor gets for
  it.
- After a large part is removed, its limit goes down too.
