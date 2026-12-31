import {
  CatmullRomCurve3,
  Group,
  Shape,
  ShapeGeometry,
  TubeGeometry,
  Vector3,
} from 'three'
import { SIDES, addMesh, createTube } from '../shapes.util'
import type { Materials } from '../scene.types'

const HALF_WIDTH = 0.43
const HALF_HEIGHT = 0.31
const LENS_OFFSET = 0.53

export function createGlasses(materials: Materials) {
  const glasses = new Group()
  const width = HALF_WIDTH
  const height = HALF_HEIGHT
  const outline = createLensShape(width, height, 0.16, 0.08)
  const rimCurve = new CatmullRomCurve3(
    outline
      .getSpacedPoints(90)
      .slice(0, -1)
      .map((point) => new Vector3(point.x, point.y, 0)),
    true,
  )
  const rim = new TubeGeometry(rimCurve, 140, 0.017, 8, true)
  const browLine = createTube(
    [
      [-width, height - 0.2, 0],
      [-width + 0.01, height - 0.05, 0],
      [-width + 0.09, height + 0.004, 0],
      [0, height + 0.014, 0],
      [width - 0.09, height + 0.004, 0],
      [width - 0.01, height - 0.05, 0],
      [width, height - 0.2, 0],
    ],
    0.032,
  )
  const lensGeometry = new ShapeGeometry(outline, 16)

  for (const side of SIDES) {
    const eyepiece = new Group()
    eyepiece.position.set(side * LENS_OFFSET, -0.03, 0)
    eyepiece.rotation.y = side * 0.17
    glasses.add(eyepiece)

    addMesh(eyepiece, rim, materials.clearFrame).castShadow = false
    addMesh(eyepiece, browLine, materials.frame)

    const lens = addMesh(eyepiece, lensGeometry, materials.glass)
    lens.castShadow = false
    lens.receiveShadow = false
  }

  const bridge = createTube(
    [
      [-0.13, 0.14, 0.06],
      [0, 0.2, 0.1],
      [0.13, 0.14, 0.06],
    ],
    0.027,
  )
  addMesh(glasses, bridge, materials.frame)

  return glasses
}

function createLensShape(
  width: number,
  height: number,
  bottom: number,
  top: number,
) {
  const shape = new Shape()
  shape.moveTo(-width + bottom, -height)
  shape.lineTo(width - bottom, -height)
  shape.quadraticCurveTo(width, -height, width, -height + bottom)
  shape.lineTo(width, height - top)
  shape.quadraticCurveTo(width, height, width - top, height)
  shape.lineTo(-width + top, height)
  shape.quadraticCurveTo(-width, height, -width, height - top)
  shape.lineTo(-width, -height + bottom)
  shape.quadraticCurveTo(-width, -height, -width + bottom, -height)

  return shape
}
