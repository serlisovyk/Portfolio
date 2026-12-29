# Local merges without pull requests

2026-12-29, accepted

## Context

One author reads every branch before it is merged. Earlier changes went through pull
requests on GitHub, which nobody else reviewed.

## Decision

An approved branch is rebased and fast-forwarded into `main` on the author's machine.

- **Pull requests**: a second place for the same approval, and merge commits in the
  history. They do give a preview on Vercel for each branch.

## Consequences

- The history of `main` is linear.
- A push of `main` deploys the site, so it needs its own yes.
- A change that has to be seen online first is pushed as a branch: Vercel builds a preview
  for it without a pull request.
