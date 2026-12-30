import { getTranslations } from 'next-intl/server'
import type { JobStatProps } from '../../types'

export default async function JobStat({ jobId, stat }: JobStatProps) {
  const t = await getTranslations(`experience.jobs.${jobId}.stats.${stat}`)

  return (
    <li>
      <span className="tracking-heading block text-3xl font-semibold md:text-4xl xl:text-5xl">
        {t('value')}
      </span>

      <span className="text-foreground-soft">{t('label')}</span>
    </li>
  )
}
