import { getTranslations } from 'next-intl/server'
import { SiTelegram } from 'react-icons/si'
import { ButtonLink, HeadingTag } from '@/shared/ui'
import { EMAIL_ADDRESS, TELEGRAM_LINK } from '@/shared/constants'

export default async function Contacts() {
  const t = await getTranslations('contacts')

  return (
    <section id="contacts" className="border-outline bg-surface border-t">
      <div className="page-container section-spacing grid items-end gap-x-20 gap-y-10 lg:grid-cols-5">
        <HeadingTag as="h2" className="text-hero whitespace-pre-line lg:col-span-3">
          {t('title')}
        </HeadingTag>

        <div className="lg:col-span-2">
          <p className="text-lead text-foreground-soft mb-6">{t('text')}</p>

          <div className="flex flex-wrap gap-3">
            <ButtonLink href={TELEGRAM_LINK}>
              <SiTelegram size={18} aria-hidden="true" />
              Telegram
            </ButtonLink>

            <ButtonLink
              variant="outline"
              href={`mailto:${EMAIL_ADDRESS}`}
              draggable={false}
              className="select-text"
            >
              {EMAIL_ADDRESS}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
