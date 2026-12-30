import type { Project } from '../types'

export const PROJECTS: Project[] = [
  {
    id: 'swoosh',
    name: 'Swoosh',
    sections: ['features', 'architecture', 'quality', 'next'],
    tags: [
      'Next.js',
      'GraphQL',
      'NestJS',
      'PostgreSQL',
      'Drizzle',
      'Stripe',
      'Claude Code',
    ],
    demo: 'https://swoosh.serlisovyk.dev',
    repository: 'https://github.com/serlisovyk/Swoosh',
  },
  {
    id: 'yourbank',
    name: 'YourBank',
    sections: ['why', 'architecture'],
    tags: ['HTML', 'CSS', 'JavaScript', 'Vite', 'Handlebars', 'Claude Code'],
    demo: 'https://yourbank.serlisovyk.dev/',
    repository: 'https://github.com/serlisovyk/YourBank',
  },
  {
    id: 'game-2048',
    name: '2048',
    sections: ['why', 'architecture'],
    tags: ['JavaScript', 'HTML', 'CSS', 'Webpack', 'Claude Code'],
    demo: 'https://2048.serlisovyk.dev/',
    repository: 'https://github.com/serlisovyk/2048',
  },
]
