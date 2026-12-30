import { Project } from '../types'

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Swoosh',
    text: 'swoosh-text',
    image: {
      src: '/pet-projects/swoosh.webp',
      alt: 'swoosh-image-alt',
    },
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
    id: '2',
    title: 'YourBank',
    text: 'yourbank-text',
    image: {
      src: '/pet-projects/yourbank.webp',
      alt: 'yourbank-image-alt',
    },
    tags: ['HTML', 'CSS', 'JavaScript', 'Vite', 'Handlebars', 'Claude Code'],
    demo: 'https://yourbank.serlisovyk.dev/',
    repository: 'https://github.com/serlisovyk/YourBank',
  },
  {
    id: '3',
    title: '2048',
    text: '2048-text',
    image: {
      src: '/pet-projects/2048.webp',
      alt: '2048-image-alt',
    },
    tags: ['JavaScript', 'HTML', 'CSS', 'Webpack', 'Claude Code'],
    demo: 'https://2048.serlisovyk.dev/',
    repository: 'https://github.com/serlisovyk/2048',
  },
]
