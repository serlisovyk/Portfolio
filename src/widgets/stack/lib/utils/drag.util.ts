import { PRESS_DISTANCE, PRESS_MS } from '../constants'
import type { DragHandlers } from '../types'

export function listenToDrag(
  list: HTMLElement,
  { onGrab, onMove, onRelease }: DragHandlers,
  signal: AbortSignal,
) {
  let held: HTMLButtonElement | undefined
  let startX = 0
  let startY = 0
  let startTime = 0
  let isDrag = false

  function grab(event: PointerEvent) {
    if (held || event.button !== 0 || !(event.target instanceof Element)) return

    const chip = event.target.closest('button')

    isDrag = false

    if (!chip || !onGrab(chip, event.clientX, event.clientY)) return

    held = chip
    startX = event.clientX
    startY = event.clientY
    startTime = event.timeStamp
    chip.dataset.held = ''
    chip.setPointerCapture(event.pointerId)
  }

  function drag(event: PointerEvent) {
    if (!held) return

    const distance = Math.hypot(event.clientX - startX, event.clientY - startY)

    if (distance > PRESS_DISTANCE) isDrag = true

    onMove(event.clientX, event.clientY)
  }

  function release(event: PointerEvent) {
    if (!held) return

    if (event.timeStamp - startTime > PRESS_MS) isDrag = true

    delete held.dataset.held
    held = undefined
    onRelease()
  }

  function stopClickAfterDrag(event: MouseEvent) {
    if (!isDrag || event.detail === 0) return

    event.preventDefault()
    event.stopPropagation()
  }

  list.addEventListener('pointerdown', grab, { signal })
  list.addEventListener('pointermove', drag, { signal })
  list.addEventListener('pointerup', release, { signal })
  list.addEventListener('pointercancel', release, { signal })
  list.addEventListener('click', stopClickAfterDrag, { signal, capture: true })
}
