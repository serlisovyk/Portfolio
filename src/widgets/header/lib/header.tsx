import { getTranslations } from 'next-intl/server'
import LanguageSwitcher from '@/features/language-switcher'
import ThemeToggle from '@/features/theme-toggle'
import HeaderContact from './components/header-contact'
import HeaderLogo from './components/header-logo'
import HeaderMenu from './components/header-menu'
import HeaderNavigation from './components/header-navigation'

export default async function Header() {
  const t = await getTranslations('header')

  return (
    <header className="bg-background border-outline theme-transition h-header sticky top-0 z-50 border-b">
      <div className="page-container menu:gap-9 flex h-full items-center gap-3">
        <HeaderLogo />

        <nav aria-label={t('navigation')} className="max-menu:hidden">
          <HeaderNavigation />
        </nav>

        <div className="max-md:hidden">
          <LanguageSwitcher />
        </div>

        <ThemeToggle />

        <HeaderContact className="max-md:hidden" />

        <HeaderMenu label={t('menu')}>
          <nav aria-label={t('navigation')}>
            <HeaderNavigation />
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-3 md:hidden">
            <LanguageSwitcher />
            <HeaderContact />
          </div>
        </HeaderMenu>
      </div>
    </header>
  )
}
