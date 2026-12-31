import { FLIP_ANGLE, UNFLIP_ANGLE } from '../constants'
import type { ChipBody, Particle } from '../types'

function createParticle(): Particle {
  return { x: 0, y: 0, previousX: 0, previousY: 0 }
}

export function createBody(): ChipBody {
  return {
    head: createParticle(),
    tail: createParticle(),
    width: 0,
    height: 0,
    radius: 0,
    length: 0,
    isGone: true,
    isFalling: false,
    isFlipped: false,
    tipSteps: 0,
  }
}

export function resizeBody(body: ChipBody, width: number, height: number) {
  body.width = width
  body.height = height
  body.radius = height / 2
  body.length = Math.max(2, width - height)
}

export function enterBody(body: ChipBody, x: number, y: number) {
  const tilt = (Math.random() - 0.5) * 1.1
  const tailX = x + Math.cos(tilt) * body.length
  const tailY = y + Math.sin(tilt) * body.length

  body.head = { x, y, previousX: x, previousY: y - 6 }
  body.tail = { x: tailX, y: tailY, previousX: tailX, previousY: tailY - 6 }
  body.isGone = false
  body.isFalling = false
  body.isFlipped = false
  body.tipSteps = 0
}

export function kickBody(body: ChipBody) {
  const { head, tail } = body
  const speedX = (Math.random() - 0.5) * 26
  const speedY = -13 - Math.random() * 17

  head.previousX = head.x - speedX
  head.previousY = head.y - speedY
  tail.previousX = tail.x + speedX * 0.4
  tail.previousY = tail.y - speedY
  body.tipSteps = 0
}

export function turnUpright(body: ChipBody) {
  const angle = Math.atan2(body.tail.y - body.head.y, body.tail.x - body.head.x)
  const limit = body.isFlipped ? UNFLIP_ANGLE : FLIP_ANGLE

  body.isFlipped = Math.abs(angle) > limit

  if (body.isFlipped) return angle + Math.PI

  return angle
}

export function getCenter({ head, tail }: ChipBody) {
  return { x: (head.x + tail.x) / 2, y: (head.y + tail.y) / 2 }
}
