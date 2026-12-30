# Size limits (MY-1038)

**Goal:** a page that got heavier is noticed before it is online.

- `size-limit` with `@size-limit/file`, script `size`, `.size-limit.json`, as in YourBank.
- Five numbers: JavaScript and CSS after gzip, fonts, pictures and the CV as they are. Each limit is
  the size of today plus less than a tenth.
- JavaScript is all of `.next/static`, so code that loads later counts too. The mascot of the
  new design will get a limit of its own.
- `README.md`, `AGENTS.md`, `ai/map.md`, a record in `ai/decisions/`.

**Check:** `npm run size` passes after a build; with a heavy library imported on purpose it
fails and names the limit.
