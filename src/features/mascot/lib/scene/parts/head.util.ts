import { Group, SphereGeometry } from 'three'
import { SIDES, addBall, addMesh, createSculpted, createTube } from '../shapes.util'
import { createGlasses } from './glasses.util'
import type { Materials, PartContext } from '../scene.types'

export const EYE_X = 0.44
export const EYE_Y = -0.06

export function createHead({ model, materials }: PartContext) {
  const head = new Group()
  const face = new Group()
  head.position.y = 2.25
  face.position.y = 1.17
  head.add(face)

  addMesh(face, createSculpted(model.hoodUp), materials.hoodie)

  const shell = addBall(face, materials.shell, [0, -0.02, -0.04], [1.2, 1.1, 1.14])
  shell.receiveShadow = false

  face.add(createScreen(materials))

  const eyes = SIDES.map((side) => {
    const eye = new Group()
    eye.position.set(side * EYE_X, EYE_Y, 1.045)
    face.add(eye)
    addBall(eye, materials.glow, [0, 0, 0], [0.125, 0.19, 0.07])

    return { side, eye }
  })

  const glasses = createGlasses(materials)
  glasses.scale.setScalar(0.84)
  glasses.position.z = 1.13
  face.add(glasses)

  for (const side of SIDES) {
    const temple = createTube(
      [
        [side * 0.795, 0.14, 1.07],
        [side * 0.87, 0.14, 0.97],
        [side, 0.13, 0.74],
        [side * 1.13, 0.11, 0.42],
      ],
      0.026,
    )
    addMesh(face, temple, materials.frame)
  }

  const smile = createTube(
    [
      [-0.15, -0.44, 1.05],
      [0, -0.5, 1.07],
      [0.15, -0.44, 1.05],
    ],
    0.024,
  )
  addMesh(face, smile, materials.glow)

  return { head, eyes }
}

function createScreen(materials: Materials) {
  const width = 1.9
  const height = 1.5
  const geometry = new SphereGeometry(
    1,
    64,
    40,
    (Math.PI - width) / 2,
    width,
    (Math.PI - height) / 2,
    height,
  )
  const screen = new Group()
  addMesh(screen, geometry, materials.screen).castShadow = false
  screen.position.set(0, -0.02, -0.04)
  screen.scale.set(1.2144, 1.1132, 1.1537)

  return screen
}
