import { useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import type { ProjectId, ProjectViewMode, SwitcherProject } from '../types'
import { getNextTabIndex } from '../utils'

export function useProjectsSwitcher(projects: SwitcherProject[]) {
  const [activeId, setActiveId] = useState(projects[0].id)
  const [view, setView] = useState<ProjectViewMode>('detailed')
  const barRef = useRef<HTMLDivElement>(null)

  function changeView(next: ProjectViewMode) {
    setView(next)
  }

  function openFromCard(event: MouseEvent<HTMLDivElement>) {
    const button = (event.target as Element).closest<HTMLElement>('[data-details]')

    if (!button) return

    const id = button.dataset.details as ProjectId

    flushSync(() => {
      setActiveId(id)
      setView('detailed')
    })

    barRef.current?.scrollIntoView({ behavior: 'instant' })
    document.getElementById(`project-tab-${id}`)?.focus({ preventScroll: true })
  }

  function moveByKey(event: KeyboardEvent<HTMLDivElement>) {
    const index = projects.findIndex((project) => project.id === activeId)
    const target = getNextTabIndex(event.key, index, projects.length)

    if (target === undefined) return

    event.preventDefault()
    setActiveId(projects[target].id)
    event.currentTarget.querySelectorAll('button')[target].focus()
  }

  return {
    activeId,
    view,
    barRef,
    setActiveId,
    changeView,
    openFromCard,
    moveByKey,
  }
}
