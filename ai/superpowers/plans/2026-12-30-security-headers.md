# Security headers (MY-1039)

**Goal:** nobody can put the site into a frame, and the browser knows what the page never asks
for.

- `next.config.ts`: `Content-Security-Policy: frame-ancestors 'none'`, `X-Content-Type-Options`,
  `Referrer-Policy`, `Permissions-Policy` for every address, the same set as in Swoosh.
- No policy for scripts. `ai/decisions/` says why.

**Check:** the four headers on three languages, a picture, the CV and `llms.txt` under
`next start`; a page from another address cannot show the site in a frame; the theme, the
languages and the console in the browser.
