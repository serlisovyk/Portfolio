import { getTranslations } from 'next-intl/server'
import { SectionHeading } from '@/shared/ui'
import ProjectCard from './components/projects-card'
import ProjectDetails from './components/project-details'
import ProjectsSwitcher from './components/projects-switcher'
import { PROJECTS, PROJECT_VIEWS } from './constants'

export default async function Projects() {
  const t = await getTranslations('projects')

  const projects = PROJECTS.map((project) => ({
    id: project.id,
    name: project.name,
    details: <ProjectDetails project={project} />,
    card: <ProjectCard project={project} />,
  }))

  const viewOptions = PROJECT_VIEWS.map(({ value, icon: Icon }) => ({
    value,
    label: t(`views.${value}`),
    icon: <Icon size={18} aria-hidden />,
  }))

  return (
    <section id="projects" className="section-spacing page-container">
      <SectionHeading description={t('description')}>{t('title')}</SectionHeading>

      <ProjectsSwitcher
        tabsLabel={t('tabs')}
        viewLabel={t('view')}
        viewOptions={viewOptions}
        projects={projects}
      />
    </section>
  )
}
