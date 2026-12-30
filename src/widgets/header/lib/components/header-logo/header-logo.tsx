import { getTranslations } from 'next-intl/server'
import { HEADER_LOGO } from '../../constants'

export default async function HeaderLogo() {
  const t = await getTranslations('header')

  return (
    <a
      href="#top"
      aria-label={t('home')}
      className="mr-auto flex items-center gap-0.5 text-2xl font-semibold tracking-tighter md:text-3xl"
    >
      {HEADER_LOGO}
      <span
        aria-hidden
        className="animate-blink bg-brand h-7 w-1 translate-y-0.5 rounded-xs"
      />
    </a>
  )
}
