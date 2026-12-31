import { Color, MeshBasicMaterial, MeshPhysicalMaterial } from 'three'
import type { MeshPhysicalMaterialParameters } from 'three'
import { createScreenMask } from './textures.util'

const ORANGE = '#ff4f00'
const SHEEN_COLOR = '#98a0b4'

function paint(color: string, parameters?: MeshPhysicalMaterialParameters) {
  return new MeshPhysicalMaterial({ color, roughness: 0.5, ...parameters })
}

function light(color: string) {
  return new MeshBasicMaterial({ color, toneMapped: false })
}

function glaze(color: string, opacity: number, roughness: number) {
  return paint(color, {
    transparent: true,
    opacity,
    roughness,
    clearcoat: 1,
    envMapIntensity: 1.5,
    depthWrite: false,
  })
}

export function createMaterials() {
  const sheenColor = new Color(SHEEN_COLOR)

  return {
    shell: paint('#f1ede6', {
      roughness: 0.32,
      clearcoat: 0.8,
      clearcoatRoughness: 0.15,
    }),
    hoodie: paint('#3a3e47', {
      roughness: 0.82,
      sheen: 0.8,
      sheenRoughness: 0.5,
      sheenColor,
    }),
    hoodieShade: paint('#2d3037', {
      roughness: 0.85,
      sheen: 0.6,
      sheenColor,
    }),
    pants: paint('#1d1f25', { roughness: 0.85 }),
    white: paint('#f5f2ed', { roughness: 0.45, clearcoat: 0.3 }),
    orange: paint(ORANGE, { roughness: 0.4, clearcoat: 0.4 }),
    soft: paint('#1b1b1e', { roughness: 0.8 }),
    frame: paint('#26282d', { metalness: 0.6, roughness: 0.3 }),
    clearFrame: glaze('#ffffff', 0.5, 0.08),
    glass: glaze('#ffffff', 0.07, 0.02),
    screen: paint('#0d0e12', {
      roughness: 0.12,
      clearcoat: 1,
      envMapIntensity: 0.8,
      transparent: true,
      alphaMap: createScreenMask(),
    }),
    steel: paint('#24262b', { metalness: 0.4, roughness: 0.45 }),
    dial: paint('#0b0c0f', { roughness: 0.15, clearcoat: 1 }),
    glow: light('#ff6a1f'),
    spark: light('#ffffff'),
  }
}
