import { getTranslations } from 'next-intl/server'
import { SectionHeading } from '@/shared/ui'
import ProjectDetails from './components/project-details'
import ProjectsSwitcher from './components/projects-switcher'
import { PROJECTS } from './constants'

export default async function Projects() {
  const t = await getTranslations('projects')

  const projects = PROJECTS.map((project) => ({
    id: project.id,
    name: project.name,
    details: <ProjectDetails project={project} />,
  }))

  return (
    <section id="projects" className="section-spacing page-container">
      <SectionHeading description={t('description')}>{t('title')}</SectionHeading>

      <ProjectsSwitcher tabsLabel={t('tabs')} projects={projects} />
    </section>
  )
}
