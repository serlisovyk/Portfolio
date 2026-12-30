import type { ComponentProps, KeyboardEventHandler, ReactNode, Ref } from 'react'
import type { SegmentedControl } from '@/shared/ui'
import type { PROJECT_VIEWS } from '../constants'

export type ProjectId = 'swoosh' | 'yourbank' | 'game-2048'

export type ProjectSectionName =
  'features' | 'why' | 'architecture' | 'quality' | 'next'

export type ProjectViewMode = (typeof PROJECT_VIEWS)[number]['value']

export interface Project {
  id: ProjectId
  name: string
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

export interface Slide {
  src: string
  alt: string
  caption: string
  video?: string
}

export interface ProjectPictureProps {
  src: string
  alt: string
  sizes: string
}

export interface SlidesProps {
  slides: Slide[]
}

export interface GalleryThumbnailProps {
  slide: Slide
  isSelected: boolean
  onClick: () => void
}

export interface ArrowButtonProps {
  direction: 'previous' | 'next'
  className?: string
  onClick: () => void
}

export interface RecordingProps {
  src: string
}

export interface LightboxProps {
  ref: Ref<HTMLDialogElement>
  slide?: Slide
  counter: string
  onClose: () => void
  onPrevious: () => void
  onNext: () => void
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
