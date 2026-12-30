'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useTransition } from 'react'
import {
  usePathname,
  useRouter,
  LOCALE_COOKIE_MAX_AGE,
  LOCALE_COOKIE_NAME,
} from '@/shared/i18n'
import { cn, setCookie } from '@/shared/utils'
import { LANGUAGE_SWITCHER_OPTIONS } from './constants'

export default function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const t = useTranslations('common')

  const [isPending, startTransition] = useTransition()

  const setLocale = (nextLocale: string) => {
    if (nextLocale === locale) return

    startTransition(() => {
      router.replace({ pathname }, { locale: nextLocale })
      setCookie(LOCALE_COOKIE_NAME, nextLocale, { maxAge: LOCALE_COOKIE_MAX_AGE })
    })
  }

  return (
    <div
      className="border-outline bg-surface/70 text-foreground theme-transition inline-flex items-center rounded-md border shadow-sm"
      role="group"
      aria-label={t('language-switcher')}
    >
      {LANGUAGE_SWITCHER_OPTIONS.map(({ code, label }) => {
        const activeLanguage = code === locale

        return (
          <button
            key={code}
            type="button"
            aria-label={`${t('language-switcher')}: ${label}`}
            aria-pressed={activeLanguage}
            disabled={isPending}
            onClick={() => setLocale(code)}
            className={cn(
              'cursor-pointer rounded-none px-3.5 py-2.5 text-sm leading-none font-semibold transition-[background-color,opacity] duration-300 first:rounded-l-md last:rounded-r-md focus-visible:z-10',
              activeLanguage
                ? 'bg-primary text-white hover:opacity-90'
                : 'hover:bg-surface-strong bg-transparent',
            )}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
