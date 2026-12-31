import { CapsuleGeometry, CylinderGeometry, Group, TorusGeometry } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { addMesh, createBand } from '../shapes.util'
import type { Materials } from '../scene.types'

export function createWatch(materials: Materials) {
  const watch = new Group()
  watch.position.set(0, -0.915, 0)
  watch.rotation.y = 0.42
  addMesh(watch, createBand(0.238, 0.17, 0.03), materials.orange)
  watch.add(createDial(materials))

  return watch
}

function createDial(materials: Materials) {
  const dial = new Group()
  dial.position.set(0, 0, 0.245)

  addMesh(dial, new RoundedBoxGeometry(0.31, 0.31, 0.09, 6, 0.07), materials.steel)
  addMesh(dial, new CylinderGeometry(0.118, 0.118, 0.03, 48), materials.dial, {
    position: [0, 0, 0.042],
    rotation: [Math.PI / 2, 0, 0],
  })
  addMesh(dial, new TorusGeometry(0.122, 0.018, 8, 48), materials.orange, {
    position: [0, 0, 0.056],
  })
  addMesh(dial, new CapsuleGeometry(0.009, 0.06, 4, 8), materials.spark, {
    position: [-0.018, 0.022, 0.064],
    rotation: [0, 0, 0.7],
  })
  addMesh(dial, new CapsuleGeometry(0.007, 0.085, 4, 8), materials.glow, {
    position: [0.026, 0.018, 0.064],
    rotation: [0, 0, -0.95],
  })
  addMesh(dial, new CylinderGeometry(0.026, 0.026, 0.05, 20), materials.orange, {
    position: [0.165, 0, 0],
    rotation: [0, 0, Math.PI / 2],
  })

  return dial
}
