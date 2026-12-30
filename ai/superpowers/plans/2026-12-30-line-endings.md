# LF everywhere and one version of Node.js (MY-1034)

**Goal:** `npm run format:check` tells the truth on Windows, and the version of Node.js is
written down once.

No spec: nothing visible changes.

- `.gitattributes`: every text file is checked out with LF; pictures, fonts and PDF are binary.
- `package.json`: `engines.node` is `24.x`. The author's machine runs it, the strictest tools of
  the next stages accept it (`size-limit` needs 24.5 or newer), and Vercel takes the version from
  this field instead of the settings of the project.
- `README.md`: Node.js 24 in the installation.
- `AGENTS.md`: the note about CRLF goes.

**Check:** a fresh clone on Windows passes `format:check` and `git status` stays clean; the
checks of `AGENTS.md` pass. The build on Vercel can be seen only after a push.
