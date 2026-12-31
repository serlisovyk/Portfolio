import { CapsuleGeometry, Group } from 'three'
import type { Object3D } from 'three'
import { SIDES, addMesh, createSculpted, createTube } from '../shapes.util'
import type { PartContext } from '../scene.types'

export function addLegs(figure: Object3D, { model, materials }: PartContext) {
  const sole = createSculpted(model.sole)
  const shoe = createSculpted(model.shoe)
  const leg = new CapsuleGeometry(0.31, 0.5, 8, 24)

  for (const side of SIDES) {
    addMesh(figure, leg, materials.pants, {
      position: [side * 0.38, 0.7, -0.02],
    })

    const foot = new Group()
    foot.position.set(side * 0.4, 0, 0.05)
    foot.rotation.y = side * 0.2
    figure.add(foot)

    addMesh(foot, sole, materials.white)
    addMesh(foot, shoe, materials.white)

    for (let row = 0; row < 3; row++) {
      const lace = createTube(
        [
          [-0.13, 0.47 - row * 0.055, 0.24 + row * 0.1],
          [0, 0.51 - row * 0.055, 0.255 + row * 0.1],
          [0.13, 0.47 - row * 0.055, 0.24 + row * 0.1],
        ],
        0.026,
        12,
      )
      addMesh(foot, lace, materials.orange)
    }
  }
}
