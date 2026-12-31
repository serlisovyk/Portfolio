const RADIANS_PER_PIXEL = 0.011
const FRAMES_PER_SECOND = 60
const DAMPING = 0.94
const RETURN_SPEED = 0.03
const STILL_VELOCITY = 0.004
const FULL_TURN = Math.PI * 2

export function createTurning(canvas: HTMLCanvasElement, onDrag: () => void) {
  const listeners = new AbortController()
  const { signal } = listeners
  let lastX: number | undefined
  let angle = 0
  let velocity = 0

  function release() {
    lastX = undefined
  }

  canvas.addEventListener(
    'pointerdown',
    (event) => {
      lastX = event.clientX
      velocity = 0
      canvas.setPointerCapture(event.pointerId)
    },
    { signal },
  )
  canvas.addEventListener(
    'pointermove',
    (event) => {
      if (lastX === undefined) return

      velocity = (event.clientX - lastX) * RADIANS_PER_PIXEL
      angle += velocity
      lastX = event.clientX
      onDrag()
    },
    { signal },
  )
  canvas.addEventListener('pointerup', release, { signal })
  canvas.addEventListener('pointercancel', release, { signal })

  function step(seconds: number) {
    if (lastX !== undefined) return angle

    const frames = seconds * FRAMES_PER_SECOND
    velocity *= DAMPING ** frames
    angle += velocity * frames

    if (Math.abs(velocity) < STILL_VELOCITY) {
      const home = Math.round(angle / FULL_TURN) * FULL_TURN
      angle += (home - angle) * (1 - (1 - RETURN_SPEED) ** frames)
    }

    return angle
  }

  function stop() {
    listeners.abort()
  }

  return { step, stop, getAngle: () => angle }
}
