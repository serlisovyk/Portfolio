'use client'

import { SegmentedControl } from '@/shared/ui'
import { cn } from '@/shared/utils'
import { useProjectsSwitcher } from '../../hooks'
import type { ProjectsSwitcherProps } from '../../types'
import ProjectTabs from '../project-tabs'
import styles from './projects-switcher.module.css'

export default function ProjectsSwitcher({
  tabsLabel,
  viewLabel,
  viewOptions,
  projects,
}: ProjectsSwitcherProps) {
  const {
    activeId,
    view,
    barRef,
    setActiveId,
    changeView,
    openFromCard,
    moveByKey,
  } = useProjectsSwitcher(projects)

  const isDetailed = view === 'detailed'

  return (
    <div className={styles.switcher}>
      <div
        ref={barRef}
        className="border-outline mb-8 flex flex-col-reverse border-b md:flex-row md:items-end md:justify-between md:gap-8 lg:mb-11"
      >
        <ProjectTabs
          label={tabsLabel}
          projects={projects}
          activeId={activeId}
          onSelect={setActiveId}
          onKeyDown={moveByKey}
          className={cn(!isDetailed && 'invisible max-md:hidden')}
        />

        <div className="mb-4 md:ml-auto">
          <SegmentedControl
            label={viewLabel}
            options={viewOptions}
            value={view}
            onChange={changeView}
          />
        </div>
      </div>

      {projects.map(({ id, details }) => (
        <div
          key={id}
          id={`project-panel-${id}`}
          role="tabpanel"
          aria-labelledby={`project-tab-${id}`}
          hidden={!isDetailed || id !== activeId}
          data-chosen={id === activeId}
        >
          {details}
        </div>
      ))}

      <div
        hidden={isDetailed}
        onClick={openFromCard}
        className="grid gap-6 lg:grid-cols-3 lg:gap-8"
      >
        {projects.map(({ id, card }) => (
          <div key={id} data-chosen={id === activeId}>
            {card}
          </div>
        ))}
      </div>
    </div>
  )
}
