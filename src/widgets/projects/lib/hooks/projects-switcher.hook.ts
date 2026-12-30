import { useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import type { ProjectViewMode, SwitcherProject } from '../types'
import { getNextTabIndex, withViewTransition } from '../utils'

export function useProjectsSwitcher(projects: SwitcherProject[]) {
  const [activeId, setActiveId] = useState(projects[0].id)
  const [view, setView] = useState<ProjectViewMode>('detailed')
  const barRef = useRef<HTMLDivElement>(null)

  function changeView(next: ProjectViewMode) {
    withViewTransition(() => flushSync(() => setView(next)))
  }

  function openFromCard(event: MouseEvent<HTMLDivElement>) {
    if (!(event.target instanceof Element)) return

    const button = event.target.closest<HTMLElement>('[data-details]')
    const project = projects.find(({ id }) => id === button?.dataset.details)

    if (!project) return

    flushSync(() => setActiveId(project.id))

    withViewTransition(() => {
      flushSync(() => setView('detailed'))
      barRef.current?.scrollIntoView({ behavior: 'instant' })
      document
        .getElementById(`project-tab-${project.id}`)
        ?.focus({ preventScroll: true })
    })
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
