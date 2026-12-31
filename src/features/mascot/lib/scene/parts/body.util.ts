import { CapsuleGeometry, CylinderGeometry } from 'three'
import type { Object3D } from 'three'
import { SIDES, addMesh, createSculpted, createTube } from '../shapes.util'
import type { PartContext } from '../scene.types'

export function addBody(body: Object3D, { model, materials }: PartContext) {
  addMesh(body, createSculpted(model.hoodie), materials.hoodie)
  addMesh(body, createRibbedHem(), materials.hoodieShade, {
    position: [0, 0.815, 0],
  })

  for (const side of SIDES) {
    const cord = createTube(
      [
        [side * 0.2, 2.12, 0.62],
        [side * 0.22, 1.9, 0.72],
        [side * 0.2, 1.68 - side * 0.04, 0.775],
      ],
      0.03,
    )
    addMesh(body, cord, materials.white)
    addMesh(body, new CapsuleGeometry(0.04, 0.09, 4, 10), materials.orange, {
      position: [side * 0.2, 1.62 - side * 0.04, 0.79],
    })
  }
}

function createRibbedHem() {
  const geometry = new CylinderGeometry(0.765, 0.7, 0.23, 120, 3, true)
  const position = geometry.getAttribute('position')

  for (let index = 0; index < position.count; index++) {
    const angle = Math.atan2(position.getX(index), position.getZ(index))
    const rib = 1 + 0.012 * Math.sin(angle * 40)
    position.setX(index, position.getX(index) * rib * 1.03)
    position.setZ(index, position.getZ(index) * rib * 0.88)
  }

  geometry.computeVertexNormals()

  return geometry
}
