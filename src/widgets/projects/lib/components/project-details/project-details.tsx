import { getTranslations } from 'next-intl/server'
import { Accordion, HeadingTag, Tags } from '@/shared/ui'
import ProjectActions from '../project-actions'
import ProjectPicture from '../project-picture'
import ProjectSection from '../project-section'
import type { ProjectProps } from '../../types'

export default async function ProjectDetails({ project }: ProjectProps) {
  const { id, name, image, sections, tags, demo, repository } = project

  const t = await getTranslations('projects')

  const items = sections.map((section) => ({
    title: t(`sections.${section}`),
    content: <ProjectSection id={id} section={section} />,
  }))

  return (
    <div className="grid items-start gap-8 lg:grid-cols-5 lg:gap-16">
      <div className="border-outline overflow-hidden rounded-3xl border lg:col-span-3">
        <ProjectPicture src={image} alt={t(`${id}.imageAlt`)} />
      </div>

      <div className="lg:col-span-2">
        <p className="text-accent font-semibold">{t(`${id}.kind`)}</p>

        <HeadingTag as="h3" className="text-title mt-2 mb-4">
          {name}
        </HeadingTag>

        <p className="text-lead text-foreground-soft">{t(`${id}.description`)}</p>

        <Tags items={tags} className="mt-6 mb-7" />

        <ProjectActions demo={demo} repository={repository} />

        <div className="mt-8">
          <Accordion name={`project-${id}`} items={items} isFirstOpen />
        </div>
      </div>
    </div>
  )
}
