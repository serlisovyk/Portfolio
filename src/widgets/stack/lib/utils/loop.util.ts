import {
  MAX_OWED_MS,
  MAX_STEPS_AWAKE,
  REST_SAMPLE_STEPS,
  STEP_MS,
} from '../constants'
import type { LoopHandlers } from '../types'

export function createLoop({ step, draw, hasSettled }: LoopHandlers) {
  let frame = 0
  let previous = 0
  let owed = 0
  let stepsAwake = 0
  let isResting = true
  let isPaused = true

  function request() {
    if (frame || isPaused || isResting) return

    previous = performance.now()
    owed = 0
    frame = requestAnimationFrame(run)
  }

  function run(time: number) {
    owed = Math.min(owed + Math.max(0, time - previous), MAX_OWED_MS)
    previous = time

    while (owed >= STEP_MS && !isResting) {
      step()
      owed -= STEP_MS
      stepsAwake += 1

      if (stepsAwake % REST_SAMPLE_STEPS === 0) {
        isResting = hasSettled() || stepsAwake >= MAX_STEPS_AWAKE
      }
    }

    draw()
    frame = isResting ? 0 : requestAnimationFrame(run)
  }

  function pause(next: boolean) {
    isPaused = next

    if (!isPaused) return request()

    cancelAnimationFrame(frame)
    frame = 0
  }

  function wake() {
    stepsAwake = 0
    isResting = false
    request()
  }

  return { wake, pause }
}
