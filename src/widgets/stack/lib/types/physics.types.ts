export interface Point {
  x: number
  y: number
}

export interface Particle extends Point {
  previousX: number
  previousY: number
}

export interface ChipBody {
  head: Particle
  tail: Particle
  width: number
  height: number
  radius: number
  length: number
  isGone: boolean
  isFalling: boolean
  isFlipped: boolean
  tipSteps: number
}

export interface Bounds {
  left: number
  right: number
  top: number
  floor: number
  headroom: number
}

export interface Grip {
  body: ChipBody
  along: number
  x: number
  y: number
}

export interface DragHandlers {
  onGrab: (chip: HTMLButtonElement, x: number, y: number) => boolean
  onMove: (x: number, y: number) => void
  onRelease: () => void
}

export interface LoopHandlers {
  step: () => void
  draw: () => void
  hasSettled: () => boolean
}
