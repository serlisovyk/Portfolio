# Security headers without a policy for scripts

2026-12-30, accepted

## Context

Next.js sends no security headers of its own. Vercel adds only `Strict-Transport-Security`.

## Decision

Every address forbids being shown in a frame, guessing the type of a file, and the camera, the
microphone and the location. Another site gets only the origin in `Referer`.

There is no `script-src`. Next.js and the theme put inline scripts into the page. A policy that
helps needs a nonce for them, and a nonce makes every page dynamic, against
[static pages](2026-08-01-static-pages.md).

- **`script-src 'unsafe-inline'`**: it stops almost nothing.

## Consequences

- The site shows no text from outside, so there is little for such a policy to stop. A form, a
  comment or a foreign script on the page opens the question again.
- A preview of the site inside a frame on another page does not work, on purpose.
