import { DirectionalLight } from 'three'
import type { Scene } from 'three'

export function addLights(scene: Scene, shadowMapSize: number) {
  const key = new DirectionalLight('#fff3e6', 2.4)
  key.position.set(-3.5, 8, 7)
  key.castShadow = true
  key.shadow.mapSize.set(shadowMapSize, shadowMapSize)
  key.shadow.radius = 4
  key.shadow.bias = -0.0006
  key.shadow.normalBias = 0.03
  Object.assign(key.shadow.camera, {
    left: -4,
    right: 4,
    top: 5,
    bottom: -5,
    near: 1,
    far: 22,
  })

  const warmRim = new DirectionalLight('#ffb48a', 2.2)
  warmRim.position.set(5, 5, -4)

  const coolRim = new DirectionalLight('#9db8ff', 1)
  coolRim.position.set(-5, 4, -3)

  scene.add(key, warmRim, coolRim)
}
