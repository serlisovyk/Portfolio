import { REST_DISTANCE } from '../constants'
import type { ChipBody, Point } from '../types'

export function createRestWatch(bodies: ChipBody[]) {
  let marks = new Map<Point, Point>()

  function forget() {
    marks = new Map()
  }

  function hasSettled() {
    let isSettled = true

    for (const body of bodies) {
      if (body.isGone) continue

      for (const particle of [body.head, body.tail]) {
        const mark = marks.get(particle)
        const distance = mark
          ? Math.hypot(particle.x - mark.x, particle.y - mark.y)
          : Infinity

        if (distance > REST_DISTANCE) isSettled = false

        marks.set(particle, { x: particle.x, y: particle.y })
      }
    }

    return isSettled
  }

  return { forget, hasSettled }
}
