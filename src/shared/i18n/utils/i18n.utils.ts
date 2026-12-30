import { RootLayoutParams } from '@/shared/types'
import { hasLocale } from 'next-intl'
import { routing } from '../routing'

export async function getCurrentLocale(params: Promise<RootLayoutParams>) {
  const { locale } = await params

  if (hasLocale(routing.locales, locale)) return locale

  return routing.defaultLocale
}
