import { getTranslations } from 'next-intl/server'
import { ButtonLink } from '@/shared/ui'
import { HEADER_CONTACT_HREF } from '../../constants'
import type { HeaderContactProps } from '../../types'

export default async function HeaderContact({ className }: HeaderContactProps) {
  const t = await getTranslations('header')

  return (
    <ButtonLink href={HEADER_CONTACT_HREF} size="sm" className={className}>
      {t('contact')}
    </ButtonLink>
  )
}
