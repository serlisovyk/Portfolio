# Agent Instructions

The instructions for every AI agent in this repository. Shared knowledge lives in
`ai/`. Chat with the author in Russian; tasks are in Russian; code, commits and docs are
in English.

## Project

The personal portfolio of Serhii Lisovyk: one page in English, Ukrainian and Russian,
in a dark and a light theme. People open it to decide whether to hire its author, so
visual polish, speed, SEO and accessibility matter more than features. The code is small
and stays small: clean, practical, readable by a stranger.

## Stack

| Area         | Choice                                               |
| ------------ | ---------------------------------------------------- |
| Framework    | Next.js, App Router, every page static               |
| UI           | React with the React Compiler                        |
| Language     | TypeScript, strict                                   |
| Styles       | Tailwind CSS; CSS modules only for local animations  |
| Languages    | next-intl: `en` (default), `uk`, `ru`                |
| Theme        | next-themes: dark (default) and light                |
| Animation    | CSS and browser APIs, no library                     |
| 3D           | three, only for the mascot, loaded on demand         |
| Icons        | React Icons                                          |
| Environment  | Checked with Zod                                     |
| Code quality | ESLint, Prettier with the Tailwind plugin            |
| Packages     | npm with `package-lock.json`, never `yarn` or `pnpm` |
| Hosting      | Vercel                                               |

Versions are in `package.json`. A library that is not in the table needs the author's
yes. Before writing code for Next.js read its page in `node_modules/next/dist/docs/`: it
describes the installed version, your memory may not.

## Read first

- `ai/map.md`: where things are and what is left out on purpose.
- `ai/workflow.md`: the steps of a task.
- `ai/rules/scope.md`: what is not added without a request.
- `ai/rules/git.md` and `ai/rules/definition-of-done.md`: branches and commits; the gate
  before handing over.
- The rules of what you touch: `ai/rules/architecture.md` and `ai/rules/style.md` for any
  code, `ai/rules/seo-accessibility.md` for anything a visitor or a crawler reads,
  `ai/rules/docs.md` for docs.
- `ai/decisions/README.md`: what was decided and why. Read the record before you change
  or restore what it covers.
- `ai/skills/README.md`: playbooks for work that repeats. `ai/prompts/README.md`: messages
  that start an agent on one task or on several.
- `ai/superpowers/` keeps plans and specs. Read only the one of the task at hand.

## What never bends

- No task work on `main`: one task is one branch.
- A plan before code, for anything beyond a small change in one file.
- The author approves every merge explicitly. `main` is never force-pushed.
- A push of `main` puts the site online. It needs the author's yes, like anything else
  that is published.
- Facts about the author (experience, jobs, numbers, contacts) come from the author. Do
  not invent or round them.
- A visible text changes in all three languages at once.
- A check is reported as passed only when its command ran and passed.

An explicit request of the author wins over a rule here. Name the tradeoff and go on.

## Tracker

Linear, team `MY`, project **Portfolio**. A task is `MY-<n>`, a milestone is a stage of
work. This is the only place that describes the tracker.

- A new task goes straight to `Todo` and follows `ai/task-template.md`.
- `In Progress`: the work has started. `In Review`: it is handed to the author. `Done`:
  it is approved and merged.

## Checks

```bash
npm run format:check
npm run lint
npm run typecheck
npm run build
npm run size
```

- CI runs the same on every push, and `npm audit`. Vercel does not wait for it, so the checks
  run here before a push of `main`.
- `npm run format` fixes the formatting.
- `size` measures the last build. A limit is raised only with a reason, see
  `ai/decisions/2026-12-30-size-limits.md`.
- The build needs `NEXT_PUBLIC_SITE_URL`, see `README.md`.
