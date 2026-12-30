import type { PlaceId, StackGroup, StackGroupId } from '../types'

export const STACK_GROUP_IDS = ['frontend', 'backend', 'devops', 'tools'] as const

export const STACK_GROUPS: Record<StackGroupId, StackGroup> = {
  frontend: { label: 'Frontend', color: 'bg-primary text-white' },
  backend: { label: 'Backend', color: 'bg-foreground text-background' },
  devops: {
    label: 'DevOps',
    color: 'bg-surface-strong text-foreground border-outline-strong border-2',
  },
  tools: { color: 'bg-tint text-on-tint' },
}

export const PLACE_NAMES: Partial<Record<PlaceId, string>> = {
  symfio: 'Symfio',
  swoosh: 'Swoosh',
  yourbank: 'YourBank',
  'game-2048': '2048',
}

export const PHONE_PREVIEW_COUNT = 8

export const STACK_CARD_ID = 'stack-card'
