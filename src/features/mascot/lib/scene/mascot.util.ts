import { prefersReducedMotion } from '@/shared/utils'
import { createBlink } from './behaviour/blink.util'
import { createLook } from './behaviour/look.util'
import { runWhileVisible } from './behaviour/loop.util'
import { createTurning } from './behaviour/turning.util'
import { createFigure } from './figure.util'
import { createMaterials } from './materials.util'
import { createStage } from './stage.util'
import type { MascotOptions } from '../types'

export async function startMascot({
  canvas,
  context,
  model,
  onReady,
  onLost,
}: MascotOptions) {
  const isStill = prefersReducedMotion()
  const stage = createStage(canvas, context)
  const figure = createFigure({ model, materials: createMaterials() })
  stage.scene.add(figure.root)

  const rest = { time: 0, lookX: 0, lookY: 0, blink: 0, turn: 0 }

  figure.pose(rest)
  stage.resize()
  await stage.compile()

  if (context.isContextLost()) throw new Error('The WebGL context is lost')

  stage.render()

  const turning = createTurning(canvas, () => {
    if (!isStill) return

    figure.pose({ ...rest, turn: turning.getAngle() })
    stage.render()
  })
  const look = createLook(canvas)
  const blink = createBlink()
  let time = 0

  const resizing = new ResizeObserver(() => {
    stage.resize()
    stage.render()
  })
  resizing.observe(canvas)

  let stopLoop: (() => void) | undefined

  if (!isStill) {
    stopLoop = runWhileVisible(canvas, (seconds) => {
      time += seconds
      figure.pose({
        time,
        ...look.step(seconds),
        blink: blink(seconds),
        turn: turning.step(seconds),
      })
      stage.render()
    })
  }

  let isStopped = false

  function stop() {
    if (isStopped) return

    isStopped = true
    stopLoop?.()
    resizing.disconnect()
    turning.stop()
    look.stop()
    canvas.removeEventListener('webglcontextlost', lose)
    stage.dispose()
  }

  function lose() {
    stop()
    onLost()
  }

  canvas.addEventListener('webglcontextlost', lose)
  onReady()

  return stop
}
