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

export const CHIP_PHYSICS =
  'physics:animate-reveal physics:cursor-grab physics:touch-none physics:opacity-0 physics:will-change-transform physics:select-none physics:in-data-pile:animate-none physics:data-held:z-10 physics:data-held:cursor-grabbing physics:data-held:shadow-2xl'

export const CHIP_LANDED = 'physics:in-data-[pile=dropped]:opacity-100'

export const CHIP_LANDED_WIDE = 'md:physics:in-data-[pile=dropped]:opacity-100'

export const CHIP_AWAY =
  'physics:pointer-events-none physics:invisible physics:absolute physics:top-0 physics:left-0 physics:block hidden'

export const CHIP_FOLDED =
  'max-md:physics:pointer-events-none max-md:physics:invisible max-md:physics:absolute max-md:physics:top-0 max-md:physics:left-0 max-md:physics:block max-md:hidden'
