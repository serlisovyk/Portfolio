import type { ComponentProps, KeyboardEventHandler, ReactNode } from 'react'
import type { SegmentedControl } from '@/shared/ui'
import type { PROJECT_VIEWS } from '../constants'

export type ProjectId = 'swoosh' | 'yourbank' | 'game-2048'

export type ProjectSectionName =
  'features' | 'why' | 'architecture' | 'quality' | 'next'

export type ProjectViewMode = (typeof PROJECT_VIEWS)[number]['value']

export interface Project {
  id: ProjectId
  name: string
  image: string
  sections: ProjectSectionName[]
  tags: string[]
  demo: string
  repository: string
}

export interface ProjectProps {
  project: Project
}

export interface ProjectActionsProps {
  demo: Project['demo']
  repository: Project['repository']
}

export interface ProjectPictureProps {
  src: Project['image']
  alt: string
}

export interface ProjectSectionProps {
  id: ProjectId
  section: ProjectSectionName
}

export interface ProjectTabsProps {
  label: string
  projects: SwitcherProject[]
  activeId: ProjectId
  className?: string
  onSelect: (id: ProjectId) => void
  onKeyDown: KeyboardEventHandler<HTMLDivElement>
}

export interface ProjectsSwitcherProps {
  tabsLabel: string
  viewLabel: string
  viewOptions: ComponentProps<typeof SegmentedControl<ProjectViewMode>>['options']
  projects: SwitcherProject[]
}

export interface SwitcherProject {
  id: ProjectId
  name: string
  details: ReactNode
  card: ReactNode
}
