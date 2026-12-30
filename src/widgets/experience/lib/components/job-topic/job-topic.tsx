import { getTranslations } from 'next-intl/server'
import { BulletList } from '@/shared/ui'
import type { JobTopicProps } from '../../types'

export default async function JobTopic({ jobId, topic }: JobTopicProps) {
  const { id, points } = topic

  const t = await getTranslations(`experience.jobs.${jobId}.topics.${id}`)

  return (
    <>
      <p>{t('text')}</p>

      <BulletList
        items={points.map((point) => t(`points.${point}`))}
        className="mt-2"
      />
    </>
  )
}
