# Static pages in three languages

2026-08-01, accepted

## Context

The page is the same for every visitor and changes only with a deployment. It is read in
English, Ukrainian and Russian, and search engines have to find each version.

## Decision

Every language has its own address, `/en`, `/uk` and `/ru`, built in advance. English is
the default and the target of `x-default`.

- **Rendering on each request**: slower, and nothing on the page depends on the request.
- **One address with a switch in the browser**: a search engine would see one language.

## Consequences

- An unknown language is a 404, not a page made on the fly.
- The theme is known only in the browser, so the markup can not depend on it.
- A new language is a message file, a line in the list of languages and a deployment.
