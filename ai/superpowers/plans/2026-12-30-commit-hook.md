# A check before every commit (MY-1040)

**Goal:** formatting and the linter no longer depend on somebody remembering them.

- Husky and `lint-staged`, script `prepare`, `.husky/pre-commit`, `.lintstagedrc.json`, as in
  YourBank. Code goes through ESLint and Prettier, styles, data and docs through Prettier.
- Only the files of the commit are checked. Types and the build stay for CI (MY-1041): they
  would make every commit wait.
- `README.md` and `ai/rules/git.md`: what the hook does. `ai/map.md`: the new files.

**Check:** in a throwaway copy, a badly formatted file is committed formatted, a mistake of the
linter stops the commit; the installation passes without `.git` and with `HUSKY=0`.
