import { getTranslations } from 'next-intl/server'
import { FiGithub } from 'react-icons/fi'
import { ButtonLink } from '@/shared/ui'
import type { ProjectActionsProps } from '../../types'

export default async function ProjectActions({
  demo,
  repository,
}: ProjectActionsProps) {
  const t = await getTranslations('projects')

  return (
    <div className="flex flex-wrap items-center gap-3">
      <ButtonLink href={demo}>{t('site')}</ButtonLink>

      <ButtonLink variant="outline" href={repository}>
        <FiGithub size={20} aria-hidden />
        {t('code')}
      </ButtonLink>
    </div>
  )
}
