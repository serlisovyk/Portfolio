import { getTranslations } from 'next-intl/server'
import { Accordion, ExternalLink, HeadingTag, Tags } from '@/shared/ui'
import type { JobProps } from '../../types'
import JobRail from '../job-rail'
import JobStat from '../job-stat'
import JobTopic from '../job-topic'

export default async function Job({ job }: JobProps) {
  const { id, company, link, mark, role, technologies, stats, topics } = job

  const t = await getTranslations(`experience.jobs.${id}`)

  const items = topics.map((topic) => ({
    title: t(`topics.${topic.id}.title`),
    content: <JobTopic jobId={id} topic={topic} />,
  }))

  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3.5 lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.9fr)] lg:gap-x-8 xl:gap-x-11">
      <JobRail mark={mark} />

      <div className="lg:top-pinned low:static mb-7 lg:sticky lg:mb-0 lg:self-start">
        <p className="text-accent mb-2.5 font-semibold">{t('period')}</p>

        <HeadingTag as="h3" className="text-title mb-3.5">
          <ExternalLink
            href={link}
            className="hover:text-accent transition-colors duration-300"
          >
            {company}
          </ExternalLink>
        </HeadingTag>

        <p className="text-lead text-foreground-soft font-medium">
          {role}, {t('employment')}
        </p>

        <Tags items={technologies} className="mt-6 max-w-md" />
      </div>

      <div>
        <p className="text-xl leading-snug tracking-tight text-pretty md:text-2xl xl:text-3xl">
          {t('intro')}
        </p>

        <ul
          role="list"
          className="flex flex-wrap justify-between gap-x-6 gap-y-5 py-8 lg:py-9"
        >
          {stats.map((stat) => (
            <JobStat key={stat} jobId={id} stat={stat} />
          ))}
        </ul>

        <Accordion name={`experience-${id}`} items={items} isFirstOpen />
      </div>
    </li>
  )
}
