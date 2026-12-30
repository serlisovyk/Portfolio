import { getTranslations } from 'next-intl/server'
import { Accordion, HeadingTag, Tags } from '@/shared/ui'
import ProjectActions from '../project-actions'
import ProjectGallery from '../project-gallery'
import ProjectSection from '../project-section'
import type { ProjectProps } from '../../types'
import { getPictures, getSlide } from '../../utils'

export default async function ProjectDetails({ project }: ProjectProps) {
  const { id, name, sections, tags, demo, repository } = project

  const t = await getTranslations('projects')

  const items = sections.map((section) => ({
    title: t(`sections.${section}`),
    content: <ProjectSection id={id} section={section} />,
  }))

  const captions: string[] = t.raw(`${id}.pictures`)

  const recording = {
    ...getSlide(project, t(`${id}.recording`)),
    video: `/pet-projects/${id}/recording.mp4`,
  }

  const slides = [recording, ...getPictures(project, captions)]

  return (
    <div className="grid items-start gap-8 lg:grid-cols-5 lg:gap-16">
      <div className="min-w-0 lg:col-span-3">
        <ProjectGallery slides={slides} />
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
