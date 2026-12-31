import type { STACK_GROUP_IDS } from '../constants'

export type StackGroupId = (typeof STACK_GROUP_IDS)[number]

export type StackFilter = StackGroupId | 'all'

export type PlaceId = 'symfio' | 'swoosh' | 'yourbank' | 'game-2048' | 'this-site'

export interface StackGroup {
  label?: string
  color: string
}

export interface Technology {
  name: string
  group: StackGroupId
  isMain?: boolean
  usedIn: readonly PlaceId[]
}

export interface StackChipProps {
  technology: Technology
  filter: StackFilter
  isExpanded: boolean
  isChosen: boolean
  onChoose: (technology: Technology) => void
}

export interface StackCardProps {
  technology?: Technology
  onClose: () => void
}

export interface StackActionsProps {
  onShake: () => void
  onRedrop: () => void
}
