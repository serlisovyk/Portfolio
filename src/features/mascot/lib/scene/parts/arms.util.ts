import { CapsuleGeometry, Group } from 'three'
import type { Object3D } from 'three'
import { addMesh, createBand, createSculpted } from '../shapes.util'
import { createMarkerHand } from './marker-hand.util'
import { createWatch } from './watch.util'
import type { Arm, PartContext } from '../scene.types'

export function addDrawingArm(body: Object3D, context: PartContext): Arm {
  const { materials } = context
  const shoulder = createShoulder(body, -1)

  addMesh(shoulder, new CapsuleGeometry(0.245, 0.28, 8, 24), materials.hoodie, {
    position: [0, -0.2, 0],
  })

  const elbow = new Group()
  elbow.position.set(0, -0.42, 0)
  shoulder.add(elbow)

  addMesh(elbow, new CapsuleGeometry(0.238, 0.2, 8, 24), materials.hoodie, {
    position: [0, -0.14, 0],
  })
  addMesh(elbow, createBand(0.262, 0.15, 0.045), materials.hoodieShade, {
    position: [0, -0.38, 0],
  })
  elbow.add(createMarkerHand(context))

  return { shoulder, elbow }
}

export function addWatchArm(body: Object3D, { model, materials }: PartContext) {
  const shoulder = createShoulder(body, 1)

  addMesh(shoulder, new CapsuleGeometry(0.245, 0.52, 8, 24), materials.hoodie, {
    position: [0, -0.36, 0],
  })
  addMesh(shoulder, createBand(0.268, 0.15, 0.045), materials.hoodieShade, {
    position: [0, -0.745, 0],
  })

  const hand = addMesh(shoulder, createSculpted(model.mitt), materials.shell, {
    position: [0, -0.95, 0],
  })
  hand.scale.x = -1
  shoulder.add(createWatch(materials))

  return shoulder
}

function createShoulder(body: Object3D, side: number) {
  const shoulder = new Group()
  shoulder.position.set(side * 0.74, 2, 0)
  body.add(shoulder)

  return shoulder
}
