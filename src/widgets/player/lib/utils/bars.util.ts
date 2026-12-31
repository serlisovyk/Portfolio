import { BARS } from '../constants'

export function drawBars(
  canvas: HTMLCanvasElement,
  levels: Uint8Array,
  time: number,
  isMoving: boolean,
) {
  const context = canvas.getContext('2d')

  if (!context) return

  const width = canvas.clientWidth * 2
  const height = canvas.clientHeight * 2

  canvas.width = width
  canvas.height = height
  context.fillStyle = BARS.color

  const step = width / BARS.count

  for (let bar = 0; bar < BARS.count; bar++) {
    const sound = (levels[bar + 1] / 255) * (0.5 + (bar / BARS.count) * 1.5)
    const ripple = isMoving ? 0.03 * Math.sin(time / 300 + bar) : 0
    const level = Math.max(0.05, sound + ripple)

    context.globalAlpha = Math.min(1, 0.35 + 0.6 * level)
    context.beginPath()
    context.roundRect(
      bar * step + step * 0.2,
      height - height * level,
      step * 0.6,
      height * level + 20,
      step * 0.3,
    )
    context.fill()
  }
}
