import type { ReactNode } from 'react'

export interface MascotProps {
  className?: string
}

export interface MascotStageProps {
  children: ReactNode
}

export type PartName = 'hoodUp' | 'hoodie' | 'shoe' | 'sole' | 'mitt' | 'grip'

export interface PartHeader {
  min: [number, number, number]
  size: number
  vertices: number
  indices: number
}

export interface SculptedPart {
  positions: Float32Array<ArrayBuffer>
  indices: Uint16Array<ArrayBuffer>
  normals: Int8Array<ArrayBuffer>
}

export type Model = Record<PartName, SculptedPart>

export interface MascotOptions {
  canvas: HTMLCanvasElement
  context: WebGL2RenderingContext
  model: Model
  onReady: () => void
  onLost: () => void
}
