# Feature-Sliced Design without `entities`

2025-11-08, accepted

## Context

The site is one page made of sections, with a few controls and shared code. It has no API
and no data that changes: projects and jobs are short lists in the code.

## Decision

Four layers: `app`, `widgets`, `features`, `shared`. The `entities` layer is left out.

- **All layers of the method**: `entities` would hold two static lists, each read by one
  section.
- **Plain `components/` folders**, as in the first commits: nothing says what may import
  what.

## Consequences

- A project or a job is described next to the section that shows it.
- `entities` comes when several sections need the same model or an API appears.
