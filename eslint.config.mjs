import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
      '@typescript-eslint/consistent-type-assertions': [
        'error',
        { assertionStyle: 'never' },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector: 'TSIntersectionType > TSTypeLiteral',
          message: 'Use `interface X extends Y` instead of `Y & { … }`.',
        },
        {
          selector: 'ReturnStatement > ConditionalExpression',
          message: 'Return early from an `if` instead of returning a ternary.',
        },
      ],
    },
  },
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    '.claude/worktrees/**',
  ]),
])

export default eslintConfig
