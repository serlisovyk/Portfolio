'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useTransition } from 'react'
import {
  usePathname,
  useRouter,
  LOCALE_COOKIE_MAX_AGE,
  LOCALE_COOKIE_NAME,
} from '@/shared/i18n'
import { SegmentedControl } from '@/shared/ui'
import { setCookie } from '@/shared/utils'
import { LANGUAGE_SWITCHER_OPTIONS } from './constants'

export default function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const t = useTranslations('common')

  const [isPending, startTransition] = useTransition()

  const setLocale = (nextLocale: string) => {
    if (isPending || nextLocale === locale) return

    startTransition(() => {
      router.replace({ pathname }, { locale: nextLocale })
      setCookie(LOCALE_COOKIE_NAME, nextLocale, { maxAge: LOCALE_COOKIE_MAX_AGE })
    })
  }

  return (
    <SegmentedControl
      variant="plain"
      label={t('language-switcher')}
      options={LANGUAGE_SWITCHER_OPTIONS}
      value={locale}
      onChange={setLocale}
    />
  )
}
