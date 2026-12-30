import { getTranslations } from 'next-intl/server'
import { FiArrowUpRight } from 'react-icons/fi'
import { ExternalLink, HeadingTag, Tags } from '@/shared/ui'
import CardGallery from '../card-gallery'
import type { ProjectProps } from '../../types'
import { getPictures } from '../../utils'

export default async function ProjectCard({ project }: ProjectProps) {
  const { id, name, tags, demo } = project

  const t = await getTranslations('projects')

  const captions: string[] = t.raw(`${id}.pictures`)
  const slides = getPictures(project, captions)

  const titleId = `project-card-${id}`
  const linkId = `${titleId}-site`
  const moreId = `${titleId}-more`

  return (
    <article className="border-outline bg-surface hover:border-outline-strong relative flex h-full flex-col overflow-hidden rounded-3xl border transition-[border-color,box-shadow] duration-500 hover:shadow-lg">
      <CardGallery slides={slides} />

      <div className="flex flex-1 flex-col p-6">
        <HeadingTag as="h3" className="mb-2 text-2xl lg:text-3xl">
          <span id={titleId}>{name}</span>
        </HeadingTag>

        <p className="text-muted mb-5">{t(`${id}.description`)}</p>

        <Tags items={tags} className="mb-5" />

        <div className="mt-auto flex items-center justify-between gap-4 font-semibold">
          <ExternalLink
            id={linkId}
            href={demo}
            aria-labelledby={`${linkId} ${titleId}`}
            className="text-accent flex min-h-11 items-center gap-2 after:absolute after:inset-0"
          >
            {t('site')}
            <FiArrowUpRight size={18} aria-hidden />
          </ExternalLink>

          <button
            id={moreId}
            type="button"
            data-details={id}
            aria-labelledby={`${moreId} ${titleId}`}
            className="text-foreground-soft hover:text-foreground relative z-10 min-h-11 cursor-pointer font-medium transition-colors duration-300"
          >
            {t('more')}
          </button>
        </div>
      </div>
    </article>
  )
}
