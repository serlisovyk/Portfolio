# Fullstack, and one spelling of the name per language

2026-12-29, accepted

## Context

The site said "Frontend", while the projects it shows have their own servers and
databases. The surname was spelled in two ways in the Ukrainian texts, and the Russian one
had a Latin letter inside.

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

- Experience is written as "since 2024": it stays true without a yearly change.
- The job at Symfio is called Fullstack Developer too.
- JSON-LD keeps the English name as `name` and the other two as `alternateName`.
- The projects on the site have to prove the server side too.
