# The newest ESLint, Prettier and TypeScript (MY-1037)

**Goal:** the tools that check the code are supported versions again, and types can be checked
without a build.

The branch starts from `my-1036-tailwind-turbopack`: all of them change `package.json`.

- ESLint 10, Prettier 3.10 and the newest Tailwind plugin of Prettier.
- TypeScript 6.0. The seventh is out, but `typescript-eslint` 8.79 and `eslint-config-next`
  16.5 still ask for a version below 6.1; checked again on 2026-12-30.
- Plugins inside `eslint-config-next` that have not declared ESLint 10 yet: no `overrides`.
  They would have to be kept in step by hand, while the warning goes away with an update.
- Scripts: `lint:fix` and `typecheck`. The second one makes the types of the routes first, so
  it works in a fresh clone.
- `tsconfig.json`: the path to a file that does not exist goes. The rest stays: Next.js writes
  the options back when they are missing, also those TypeScript 6 has by default.
- `README.md`, `AGENTS.md`: the new scripts. `ai/decisions/`: why TypeScript 6.

**Check:** `npm ci` in a clean copy without `--force`; format, lint, types, build; a mistake
made on purpose is caught by `lint` and by `typecheck`.
