import type { Object3D } from 'three'
import type { Model } from '../types'
import type { createMaterials } from './materials.util'

export type Materials = ReturnType<typeof createMaterials>

export interface PartContext {
  model: Model
  materials: Materials
}

export interface Arm {
  shoulder: Object3D
  elbow: Object3D
}

export interface Pose {
  time: number
  lookX: number
  lookY: number
  blink: number
  turn: number
}
