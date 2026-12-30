import { useState, type KeyboardEvent } from 'react'
import type { SwitcherProject } from '../types'
import { getNextTabIndex } from '../utils'

export function useProjectsSwitcher(projects: SwitcherProject[]) {
  const [activeId, setActiveId] = useState(projects[0].id)

  function moveByKey(event: KeyboardEvent<HTMLDivElement>) {
    const index = projects.findIndex((project) => project.id === activeId)
    const target = getNextTabIndex(event.key, index, projects.length)

    if (target === undefined) return

    event.preventDefault()
    setActiveId(projects[target].id)
    event.currentTarget.querySelectorAll('button')[target].focus()
  }

  return { activeId, setActiveId, moveByKey }
}
