import { useTranslations } from 'next-intl'
import { SiGithub } from 'react-icons/si'
import { REPOSITORY_LINK } from '@/shared/constants'
import CurrentYear from './components/current-year'

export default function Footer() {
  const t = useTranslations('common')

  return (
    <footer className="border-foreground/25 text-foreground/80 flex items-center justify-center gap-1 border-t py-6 text-sm">
      <p>
        {t('name-surname')} · <CurrentYear buildYear={new Date().getFullYear()} />
      </p>

      <a
        href={REPOSITORY_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('source-code')}
        title={t('source-code')}
        className="hover:text-foreground focus-visible:ring-primary/50 focus-visible:ring-offset-background inline-flex size-10 items-center justify-center rounded-md transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        <SiGithub size={20} aria-hidden="true" />
      </a>
    </footer>
  )
}
