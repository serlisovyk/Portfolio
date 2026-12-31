import {
  DAMPING,
  FALL_DEPTH,
  FLOOR_FRICTION,
  GRAVITY,
  GRIP_PULL,
  GRIP_STIFFNESS,
  MAX_SPEED,
  MAX_TIP_STEPS,
  RELAXATION_PASSES,
} from '../constants'
import type { Bounds, ChipBody, Grip, Particle } from '../types'
import { separate } from './collision.util'

function move(particle: Particle) {
  let speedX = (particle.x - particle.previousX) * DAMPING
  let speedY = (particle.y - particle.previousY) * DAMPING
  const speed = Math.hypot(speedX, speedY)

  if (speed > MAX_SPEED) {
    speedX *= MAX_SPEED / speed
    speedY *= MAX_SPEED / speed
  }

  particle.previousX = particle.x
  particle.previousY = particle.y
  particle.x += speedX
  particle.y += speedY + GRAVITY
}

function pullToGrip({ body, along, x, y }: Grip, { left, right, top }: Bounds) {
  const { head, tail, radius } = body
  const targetX = Math.min(Math.max(x, left + radius), right - radius)
  const targetY = Math.max(y, top + radius)
  const pullX = (targetX - head.x - (tail.x - head.x) * along) * GRIP_PULL
  const pullY = (targetY - head.y - (tail.y - head.y) * along) * GRIP_PULL

  head.x += pullX * (1 - along) * GRIP_STIFFNESS
  head.y += pullY * (1 - along) * GRIP_STIFFNESS
  tail.x += pullX * along * GRIP_STIFFNESS
  tail.y += pullY * along * GRIP_STIFFNESS
}

function keepLength({ head, tail, length }: ChipBody) {
  const spanX = tail.x - head.x
  let spanY = tail.y - head.y
  let distance = Math.hypot(spanX, spanY)

  if (distance < 0.01) {
    spanY = 1
    distance = 1
  }

  const correction = (distance - length) / distance / 2

  head.x += spanX * correction
  head.y += spanY * correction
  tail.x -= spanX * correction
  tail.y -= spanY * correction
}

function keepInside(
  particle: Particle,
  radius: number,
  { left, right, floor }: Bounds,
  hasFloor: boolean,
) {
  particle.x = Math.min(Math.max(particle.x, left + radius), right - radius)

  if (hasFloor && particle.y > floor - radius) {
    particle.y = floor - radius
    particle.previousX += (particle.x - particle.previousX) * FLOOR_FRICTION
  }
}

function tipOver(body: ChipBody, { left, right, headroom }: Bounds) {
  const { head, tail, radius, length } = body
  const [top, bottom] = head.y < tail.y ? [head, tail] : [tail, head]

  const isStuck =
    top.y - radius < headroom &&
    bottom.y - top.y > length * 0.3 &&
    Math.abs(top.y - top.previousY) < 1.5

  if (!isStuck || body.tipSteps > MAX_TIP_STEPS) return

  let direction = top.x < bottom.x ? -1 : 1

  if (bottom.x < left + length) direction = 1
  if (bottom.x > right - length) direction = -1

  body.tipSteps += 1
  top.x += direction * 0.3
}

export function stepPile(bodies: ChipBody[], bounds: Bounds, grip?: Grip) {
  const present = bodies.filter((body) => !body.isGone)

  for (const body of present) {
    if (!grip && !body.isFalling) tipOver(body, bounds)

    move(body.head)
    move(body.tail)
  }

  for (let pass = 0; pass < RELAXATION_PASSES; pass += 1) {
    if (grip) pullToGrip(grip, bounds)

    present.forEach((body, index) => {
      if (!body.isFalling) {
        for (let other = index + 1; other < present.length; other += 1) {
          if (!present[other].isFalling) separate(body, present[other])
        }
      }

      keepLength(body)

      for (const particle of [body.head, body.tail]) {
        keepInside(particle, body.radius, bounds, !body.isFalling)
      }
    })
  }

  for (const body of present) {
    const top = Math.min(body.head.y, body.tail.y)

    if (body.isFalling && top > bounds.floor + FALL_DEPTH) body.isGone = true
  }
}
