import { CapsuleGeometry, CylinderGeometry, Group } from 'three'
import { addMesh, createSculpted } from '../shapes.util'
import type { Materials, PartContext } from '../scene.types'

export function createMarkerHand({ model, materials }: PartContext) {
  const hand = new Group()
  hand.position.set(0, -0.66, 0.02)
  hand.rotation.set(0.1, 0.12, 0.98)
  addMesh(hand, createSculpted(model.grip), materials.shell)
  hand.add(createMarker(materials))

  return hand
}

function createMarker(materials: Materials) {
  const marker = new Group()
  marker.position.set(0, 0, 0.13)

  addMesh(marker, new CapsuleGeometry(0.078, 0.86, 8, 24), materials.white, {
    position: [0, 0.13, 0],
  })
  addMesh(marker, new CylinderGeometry(0.082, 0.082, 0.15, 28), materials.orange, {
    position: [0, 0.47, 0],
  })
  addMesh(marker, new CylinderGeometry(0.074, 0.032, 0.13, 24), materials.soft, {
    position: [0, -0.4, 0],
  })
  addMesh(marker, new CylinderGeometry(0.032, 0.012, 0.09, 16), materials.orange, {
    position: [0, -0.505, 0],
  })

  return marker
}
