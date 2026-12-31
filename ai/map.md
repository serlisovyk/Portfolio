# Map

Where things are. How to write them: `ai/rules/`. Why they are so: `ai/decisions/`.

## Root

| Path                 | What it is                                                  |
| -------------------- | ----------------------------------------------------------- |
| `AGENTS.md`          | Instructions for agents; `CLAUDE.md` only imports it        |
| `ai/`                | Workflow, rules, decisions, skills, prompts, plans          |
| `.claude/skills/`    | Makes the playbooks of `ai/skills/` visible to Claude Code  |
| `next.config.ts`     | Next.js with Tailwind, next-intl and the security headers   |
| `eslint.config.mjs`  | ESLint with the presets of Next.js                          |
| `.size-limit.js`     | How large the build and the pictures may be                 |
| `.github/workflows/` | Checks on every push, and the audit of packages             |
| `.husky/`            | The hook before a commit; it runs `lint-staged`             |
| `.lintstagedrc.json` | What the hook runs on which files                           |
| `.prettierrc`        | Formatting                                                  |
| `.env.sample`        | The required environment variables                          |
| `public/`            | Photos, CV, logos, pictures, recordings, mascot, `llms.txt` |

## `src`

| Path                              | What it is                                         |
| --------------------------------- | -------------------------------------------------- |
| `proxy.ts`                        | Sends a visitor to a language, by next-intl        |
| `app/[locale]/layout.tsx`         | Language, font, metadata, JSON-LD, providers       |
| `app/[locale]/page.tsx`           | The order of the sections                          |
| `app/[locale]/globals.css`        | Tailwind, tokens of both themes, sizes, focus      |
| `app/icon.svg` and others         | Icon of the tab and of the home screen             |
| `app/sitemap.ts`, `app/robots.ts` | `/sitemap.xml` and `/robots.txt`                   |
| `widgets/header`                  | Menu, language and theme switches                  |
| `widgets/intro`                   | The first screen: name, role, Kyiv time, photo     |
| `widgets/stack`                   | Falling technologies and where each was used       |
| `widgets/experience`              | Jobs                                               |
| `widgets/projects`                | Pet projects; their list is in its constants       |
| `widgets/about`                   | About the author, profiles, the skyline of Dnipro  |
| `widgets/contacts`                | The invitation to write: Telegram and email        |
| `widgets/footer`                  | Name, city, year, links, the way back to the top   |
| `widgets/player`                  | The music player in the left bottom corner         |
| `features/language-switcher`      | Switch between the three languages                 |
| `features/theme-toggle`           | Dark and light                                     |
| `features/socials`                | Links to profiles                                  |
| `features/mascot`                 | The 3D mascot and its picture                      |
| `features/music`                  | Music made by the browser, shared state, button    |
| `shared/config`                   | Environment variables, checked with Zod            |
| `shared/constants`                | Contacts, SEO texts and JSON-LD, cookies           |
| `shared/i18n`                     | Languages, routing, navigation                     |
| `shared/i18n/messages`            | Translated texts: `en.json`, `uk.json`, `ru.json`  |
| `shared/providers`                | Providers of the whole app                         |
| `shared/theme`                    | Theme provider and the class on `html`             |
| `shared/types`                    | Types used by several modules                      |
| `shared/ui`                       | Button, tags, headings, switch, accordion and more |
| `shared/utils`                    | `cn`, cookies                                      |

## Left out on purpose

- `entities`: [why](decisions/2025-11-08-fsd-without-entities.md).
- Tests: [why](decisions/2026-08-01-no-automated-tests.md).
- API routes and a database: the site only shows, contacts are links.
