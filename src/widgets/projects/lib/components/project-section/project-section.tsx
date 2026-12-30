import { getTranslations } from 'next-intl/server'
import { BulletList } from '@/shared/ui'
import type { ProjectSectionProps } from '../../types'

export default async function ProjectSection({ id, section }: ProjectSectionProps) {
  const t = await getTranslations('projects')

  const content: string | string[] = t.raw(`${id}.${section}`)

  if (Array.isArray(content)) {
    return <BulletList items={content} />
  }

  return <p>{content}</p>
}
