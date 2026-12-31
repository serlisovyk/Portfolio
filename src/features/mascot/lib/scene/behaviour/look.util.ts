import { MathUtils } from 'three'

const EASING = 6

export function createLook(canvas: HTMLCanvasElement) {
  let pointer: PointerEvent | undefined
  let lookX = 0
  let lookY = 0

  function follow(event: PointerEvent) {
    if (event.pointerType !== 'touch') pointer = event
  }

  window.addEventListener('pointermove', follow, { passive: true })

  function step(seconds: number) {
    if (pointer) {
      const { left, top, width, height } = canvas.getBoundingClientRect()
      const easing = 1 - Math.exp(-seconds * EASING)
      const targetX = MathUtils.clamp(
        (pointer.clientX - left - width / 2) / (window.innerWidth * 0.45),
        -1,
        1,
      )
      const targetY = MathUtils.clamp(
        (pointer.clientY - top - height * 0.36) / (window.innerHeight * 0.5),
        -1,
        1,
      )
      lookX += (targetX - lookX) * easing
      lookY += (targetY - lookY) * easing
    }

    return { lookX, lookY }
  }

  function stop() {
    window.removeEventListener('pointermove', follow)
  }

  return { step, stop }
}
