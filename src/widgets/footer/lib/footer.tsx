import { getTranslations } from 'next-intl/server'
import { FiArrowUp, FiCode } from 'react-icons/fi'
import Socials from '@/features/socials'
import { ExternalLink } from '@/shared/ui'
import { REPOSITORY_LINK } from '@/shared/constants'
import CurrentYear from './components/current-year'

export default async function Footer() {
  const t = await getTranslations('footer')

  return (
    <footer className="bg-surface text-muted">
      <div className="border-outline page-container flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t py-7">
        <p className="text-balance">
          {t('name')} · {t('location')} ·{' '}
          <CurrentYear buildYear={new Date().getFullYear()} />
        </p>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 max-sm:w-full">
          <Socials />

          <ExternalLink
            href={REPOSITORY_LINK}
            aria-label={t('source-code-label')}
            className="hover:text-accent inline-flex min-h-11 items-center gap-2 transition-colors duration-300"
          >
            <FiCode size={18} aria-hidden="true" />
            {t('source-code')}
          </ExternalLink>

          <a
            href="#top"
            className="group hover:text-accent inline-flex min-h-11 items-center gap-2 transition-colors duration-300 max-sm:ml-auto"
          >
            {t('back-to-top')}
            <FiArrowUp
              size={18}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </footer>
  )
}
