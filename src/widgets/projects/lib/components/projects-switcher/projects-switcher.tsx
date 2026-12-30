'use client'

import { useProjectsSwitcher } from '../../hooks'
import type { ProjectsSwitcherProps } from '../../types'
import ProjectTabs from '../project-tabs'

export default function ProjectsSwitcher({
  tabsLabel,
  projects,
}: ProjectsSwitcherProps) {
  const { activeId, setActiveId, moveByKey } = useProjectsSwitcher(projects)

  return (
    <>
      <div className="border-outline mb-8 border-b lg:mb-11">
        <ProjectTabs
          label={tabsLabel}
          projects={projects}
          activeId={activeId}
          onSelect={setActiveId}
          onKeyDown={moveByKey}
        />
      </div>

      {projects.map(({ id, details }) => (
        <div
          key={id}
          id={`project-panel-${id}`}
          role="tabpanel"
          aria-labelledby={`project-tab-${id}`}
          hidden={id !== activeId}
        >
          {details}
        </div>
      ))}
    </>
  )
}
