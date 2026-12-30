import { getTranslations } from 'next-intl/server'
import { SectionHeading } from '@/shared/ui'
import Job from './components/job'
import { JOBS } from './constants'

export default async function Experience() {
  const t = await getTranslations('experience')

  return (
    <section id="experience" className="section-spacing page-container">
      <SectionHeading description={t('description')}>{t('title')}</SectionHeading>

      <ol role="list" className="space-y-16 lg:space-y-24">
        {JOBS.map((job) => (
          <Job key={job.id} job={job} />
        ))}
      </ol>
    </section>
  )
}
