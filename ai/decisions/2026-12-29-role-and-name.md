# Fullstack, and one spelling of the name per language

2026-12-29, accepted, not built (MY-1031)

## Context

The site says "Frontend", while the projects it shows have their own servers and
databases. The surname is spelled in two ways in the Ukrainian texts, and the Russian one
has a Latin letter inside.

## Decision

The role is **Fullstack** in every language. The name:

| Language  | Name           |
| --------- | -------------- |
| English   | Serhii Lisovyk |
| Ukrainian | Сергій Лісовик |
| Russian   | Сергей Лесовик |

- **Staying "Frontend"**: a narrower role is easier to prove, but it hides half of the
  work that is shown.

## Consequences

- JSON-LD keeps the English name as `name` and the other two as `alternateName`.
- The projects on the site have to prove the server side too.
