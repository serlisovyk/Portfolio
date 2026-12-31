import { CanvasTexture } from 'three'

export function createScreenMask() {
  return drawTexture(760, 600, (context) => {
    context.fillStyle = '#000'
    context.fillRect(0, 0, 760, 600)
    context.fillStyle = '#fff'
    context.beginPath()
    context.roundRect(70, 106, 620, 400, 150)
    context.fill()
  })
}

export function createFloorShadow() {
  return drawTexture(256, 256, (context) => {
    const gradient = context.createRadialGradient(128, 128, 10, 128, 128, 126)
    gradient.addColorStop(0, '#000a')
    gradient.addColorStop(0.5, '#0004')
    gradient.addColorStop(1, '#0000')
    context.fillStyle = gradient
    context.fillRect(0, 0, 256, 256)
  })
}

function drawTexture(
  width: number,
  height: number,
  draw: (context: CanvasRenderingContext2D) => void,
) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const context = canvas.getContext('2d')

  if (context) draw(context)

  return new CanvasTexture(canvas)
}
