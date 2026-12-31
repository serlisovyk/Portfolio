# Portfolio

🧑‍💻 Personal portfolio website for Serhii Lisovyk.

The portfolio of a fullstack developer: it presents skills, commercial experience,
selected pet projects, and contact links through a compact multilingual Next.js
application. The project is intentionally small, but structured with Feature-Sliced Design
layers: App Router routes, widgets, features, shared UI, providers, i18n, theme,
configuration, and SEO helpers.

## ✨ Features

- Localized portfolio pages for English, Ukrainian, and Russian
- Static localized routes with `next-intl`
- Dark and light theme support with `next-themes`
- Intro, about, skills, experience, projects, contacts, header, and footer sections
- Responsive layout for desktop, tablet, and mobile screens
- Optimized local images with `next/image`
- A 3D mascot that loads on demand, with a picture in its place until then
- SEO metadata, Open Graph, Twitter cards, sitemap, robots.txt, and JSON-LD
- `llms.txt` for LLM-oriented site context
- Environment validation with Zod
- Utility-first styling with Tailwind CSS

## 🧰 Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Feature-Sliced Design
- next-intl
- next-themes
- Zod
- three
- React Icons
- ESLint
- Prettier
- npm

## 📁 Project Structure

```text
src/
  app/        Next.js routes, layout, global styles, metadata
  widgets/    Page sections composed into the portfolio page
  features/   Reusable feature-level UI: socials, language switcher, theme toggle, music, 3D mascot
  shared/     Shared UI, providers, theme, i18n, config, constants
public/       Photo, project screenshots, company logos, llms.txt
ai/           How the work on this repository is done: workflow, rules, skills
```

## 🤖 AI Workflow

I plan each task, review every change and decide what ships; Claude Code is the coding
assistant I work with. The process lives in the repository:

| Part                                      | What it holds                                        |
| ----------------------------------------- | ---------------------------------------------------- |
| [`AGENTS.md`](AGENTS.md)                  | The project, its stack and what never bends          |
| [`ai/workflow.md`](ai/workflow.md)        | How a task goes from the tracker to `main`           |
| [`ai/rules/`](ai/rules)                   | How the code, the texts and the docs are written     |
| [`ai/decisions/`](ai/decisions/README.md) | Why things are the way they are                      |
| [`ai/skills/`](ai/skills/README.md)       | Steps that repeat: a review of the own diff, a merge |
| [`ai/prompts/`](ai/prompts/README.md)     | Messages that start an agent on a task               |

Every change goes the same way: a task → a plan → the code on its own branch → checks and a
review → my approval → a merge into `main`.

## ⚙️ Environment Variables

Create a `.env` file in the project root. Use `.env.sample` as the list of
required keys.

```env
NEXT_PUBLIC_SITE_URL='https://example.com'
```

`NEXT_PUBLIC_SITE_URL` is required. It should contain the canonical public origin
without a trailing locale segment. The value is validated with Zod and used for
canonical URLs, alternate language URLs, sitemap, robots.txt, Open Graph images,
and JSON-LD.

## 🚀 Scripts

You need Node.js 24.

Install dependencies:

```bash
npm install
```

This also sets up a hook: before every commit ESLint and Prettier check the files in it
and fix what they can.

Run in development mode:

```bash
npm run dev
```

Build the application:

```bash
npm run build
```

Run the production server:

```bash
npm run start
```

Format code:

```bash
npm run format
```

Check formatting:

```bash
npm run format:check
```

Run linting:

```bash
npm run lint
```

Run linting and fix what can be fixed:

```bash
npm run lint:fix
```

Check types:

```bash
npm run typecheck
```

Check the size of the build, after `npm run build`:

```bash
npm run size
```

## 🔄 CI

Every push runs two [GitHub Actions](.github/workflows):

- [`ci.yml`](.github/workflows/ci.yml): formatting, linter, types, build and the size limits
  from [`.size-limit.js`](.size-limit.js).
- [`audit.yml`](.github/workflows/audit.yml): known vulnerabilities in the packages, also once
  a week. A high or critical one in a package of the site fails the run.

`main` deploys to Vercel by itself, other branches get a preview. Vercel does not wait for these
checks.

## 🌍 Routes

```http
GET /en
GET /uk
GET /ru
GET /sitemap.xml
GET /robots.txt
GET /llms.txt
```

The localized pages are generated statically through `generateStaticParams`.
Unknown locale params are disabled with `dynamicParams = false`.

## 🔎 SEO Notes

- Metadata is generated per locale in `src/app/[locale]/layout.tsx`.
- Shared SEO constants and JSON-LD live in `src/shared/constants`.
- Sitemap and metadata language alternates reuse the same locale source.
- `robots.txt` points crawlers to the generated sitemap.
- `llms.txt` lives in `public` and summarizes the portfolio for LLM crawlers.

## 🧱 Architecture Notes

- The project follows a compact Feature-Sliced Design structure.
- `layout.tsx` owns locale setup, metadata, JSON-LD, font setup, and providers.
- `page.tsx` composes widgets into the main portfolio page.
- `widgets` own page sections and may import `features` and `shared`.
- `features` contain reusable user-facing actions and may import `shared`.
- `shared` contains reusable infrastructure and UI primitives and must stay
  independent from `widgets`.
- `entities` is intentionally absent until the project gets a meaningful
  domain/API model.
- Theme setup wraps `next-themes` and keeps the initial theme class stable.
- Environment config is parsed once through `src/shared/config`.
