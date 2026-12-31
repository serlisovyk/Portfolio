import { Group } from 'three'
import { addDrawingArm, addWatchArm } from './parts/arms.util'
import { addBody } from './parts/body.util'
import { EYE_X, EYE_Y, createHead } from './parts/head.util'
import { addLegs } from './parts/legs.util'
import type { PartContext, Pose } from './scene.types'

export function createFigure(context: PartContext) {
  const root = new Group()
  const body = new Group()
  root.add(body)

  const { head, eyes } = createHead(context)
  body.add(head)

  addBody(body, context)
  addLegs(root, context)

  const drawingArm = addDrawingArm(body, context)
  const watchArm = addWatchArm(body, context)

  function pose({ time, lookX, lookY, blink, turn }: Pose) {
    const breath = Math.sin(time * 1.9)

    root.rotation.y = turn
    body.scale.set(1 - breath * 0.006, 1 + breath * 0.008, 1 - breath * 0.006)
    head.rotation.set(lookY * 0.24, lookX * 0.5, lookX * -0.06)

    for (const { side, eye } of eyes) {
      eye.scale.y = 1 - blink * 0.92
      eye.position.x = side * EYE_X + lookX * 0.035
      eye.position.y = EYE_Y - lookY * 0.03
    }

    drawingArm.shoulder.rotation.set(-0.25, 0, -0.95 + Math.sin(time * 1.3) * 0.035)
    drawingArm.elbow.rotation.set(-0.2, 0, -0.5 + Math.sin(time * 2.1) * 0.05)
    watchArm.rotation.set(-0.1, 0, 0.42 + breath * 0.03)
  }

  return { root, pose }
}
