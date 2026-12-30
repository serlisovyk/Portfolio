import { SITE_URL_ENV } from '../config'
import { routing } from '../i18n'
import { MetaByLocale } from '../types'
import {
  EMAIL_ADDRESS,
  GITHUB_LINK,
  LINKEDIN_LINK,
  TELEGRAM_LINK,
  INSTAGRAM_LINK,
} from './personal.constants'

export const metaByLocale: MetaByLocale = {
  ru: {
    title: 'Сергей Лесовик — Fullstack-разработчик',
    description:
      'Fullstack-разработчик, в коммерческой разработке с 2024 года. Создаю быстрые и понятные сайты на Next.js, React и TypeScript.',
    siteName: 'Сергей Лесовик — Портфолио',
  },
  uk: {
    title: 'Сергій Лісовик — Fullstack-розробник',
    description:
      'Fullstack-розробник, у комерційній розробці з 2024 року. Створюю швидкі та зрозумілі сайти на Next.js, React і TypeScript.',
    siteName: 'Сергій Лісовик — Портфоліо',
  },
  en: {
    title: 'Serhii Lisovyk — Fullstack Developer',
    description:
      'Fullstack developer, working commercially since 2024. I build fast and clear websites with Next.js, React and TypeScript.',
    siteName: 'Serhii Lisovyk — Portfolio',
  },
}

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Serhii Lisovyk',
  alternateName: ['Сергей Лесовик', 'Сергій Лісовик'],
  jobTitle: 'Fullstack Developer',
  url: SITE_URL_ENV,
  image: `${SITE_URL_ENV}/profile.jpg`,
  email: EMAIL_ADDRESS,
  sameAs: [GITHUB_LINK, LINKEDIN_LINK, TELEGRAM_LINK, INSTAGRAM_LINK],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dnipro',
    addressCountry: 'UA',
  },
  knowsAbout: [
    'Fullstack Development',
    'Frontend Development',
    'React',
    'Next.js',
    'TypeScript',
    'Node.js',
    'NestJS',
    'PostgreSQL',
    'Web Performance',
  ],
  knowsLanguage: ['uk', 'ru', 'en'],
}

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Serhii Lisovyk — Fullstack Developer',
  url: SITE_URL_ENV,
  creator: {
    '@type': 'Person',
    name: 'Serhii Lisovyk',
  },
}

export const homepageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Portfolio — Serhii Lisovyk',
  url: SITE_URL_ENV,
  isPartOf: {
    '@type': 'WebSite',
    url: SITE_URL_ENV,
  },
}

export function getLanguageAlternates() {
  return {
    'x-default': `${SITE_URL_ENV}/${routing.defaultLocale}`,
    ...Object.fromEntries(
      routing.locales.map((locale) => [locale, `${SITE_URL_ENV}/${locale}`]),
    ),
  }
}
