import { DROP_RATIO, HEIGHT_CHANGE_MS, NARROW_WIDTH } from '../constants'
import type { Grip } from '../types'
import { createBody, enterBody, kickBody, resizeBody } from './body.util'
import { listenToDrag } from './drag.util'
import { createLoop } from './loop.util'
import { measureBounds, measureChip, placeAnchor, placeChip } from './pile-view.util'
import { createRestWatch } from './rest.util'
import { stepPile } from './simulation.util'

export function createPile(
  box: HTMLElement,
  list: HTMLElement,
  anchor: HTMLElement,
) {
  const chips = Array.from(list.querySelectorAll('button'))
  const bodies = chips.map(createBody)
  const listeners = new AbortController()

  let homes = chips.map(measureChip)
  let width = box.clientWidth
  let height = box.offsetHeight
  let followed = -1
  let isDropped = false
  let isOnScreen = false
  let grip: Grip | undefined
  let pointer = { x: 0, y: 0 }

  function aimGrip() {
    if (!grip) return

    const { left, top } = box.getBoundingClientRect()

    grip.x = pointer.x - left
    grip.y = pointer.y - top
  }

  function followScroll() {
    if (!grip) return

    aimGrip()
    wake()
  }

  function step() {
    stepPile(bodies, measureBounds(box), grip)
  }

  function draw() {
    bodies.forEach((body, index) => {
      if (!body.isGone) placeChip(chips[index], body, homes[index])
    })

    const body = bodies[followed]

    if (body && !body.isGone) placeAnchor(anchor, body)
  }

  const watch = createRestWatch(bodies)
  const loop = createLoop({ step, draw, hasSettled: watch.hasSettled })

  function wake() {
    watch.forget()
    loop.wake()
  }

  function rain(indexes: number[]) {
    const screenTop = -Math.max(0, box.getBoundingClientRect().top)
    const stagger = width < NARROW_WIDTH ? 26 : 20

    indexes
      .map((index) => ({ index, order: Math.random() }))
      .sort((first, second) => first.order - second.order)
      .forEach(({ index }, position) => {
        const body = bodies[index]
        const room = Math.max(1, width - body.width)
        const x = body.radius + Math.random() * room
        const y = screenTop - 50 - position * stagger - Math.random() * 60

        enterBody(body, x, y)
      })
  }

  function measure() {
    homes = chips.map(measureChip)
    height = box.offsetHeight
    bodies.forEach((body, index) => {
      resizeBody(body, homes[index].width, homes[index].height)
    })
  }

  function getPresent() {
    return chips.map((_, index) => index).filter((index) => !homes[index].isAway)
  }

  function drop() {
    measure()
    isDropped = true
    box.dataset.pile = 'dropped'
    bodies.forEach((body) => {
      body.isGone = true
    })
    rain(getPresent())
    draw()
    wake()
  }

  function sync() {
    measure()

    if (!isDropped) return

    const arrivals: number[] = []

    bodies.forEach((body, index) => {
      const { isAway } = homes[index]

      if (isAway) body.isFalling = true
      else if (body.isGone || body.isFalling) arrivals.push(index)
    })
    rain(arrivals)
    draw()
    wake()
  }

  function update() {
    const from = height

    sync()

    if (from === height) return

    box.animate([{ height: `${from}px` }, { height: `${height}px` }], {
      duration: HEIGHT_CHANGE_MS,
      easing: 'ease',
    })
  }

  function resize() {
    if (box.clientWidth === width) return sync()

    width = box.clientWidth

    if (isDropped) drop()
    else measure()
  }

  function shake() {
    if (!isDropped) return drop()

    bodies.forEach(kickBody)
    wake()
  }

  function follow(index: number) {
    followed = index
    draw()
  }

  function pauseWhenUnseen() {
    loop.pause(!isOnScreen || document.hidden)
  }

  listenToDrag(
    list,
    {
      onGrab(chip, x, y) {
        const body = bodies[chips.indexOf(chip)]

        if (!isDropped || !body || body.isGone || body.isFalling) return false

        const { left, top } = box.getBoundingClientRect()
        const { head, tail, length } = body
        const along =
          ((x - left - head.x) * (tail.x - head.x) +
            (y - top - head.y) * (tail.y - head.y)) /
          length ** 2

        pointer = { x, y }
        grip = { body, along: Math.min(1, Math.max(0, along)), x: 0, y: 0 }
        aimGrip()
        wake()

        return true
      },
      onMove(x, y) {
        pointer = { x, y }
        aimGrip()
        wake()
      },
      onRelease() {
        grip = undefined
        wake()
      },
    },
    listeners.signal,
  )

  const visibility = new IntersectionObserver(
    (entries) => {
      const entry = entries[entries.length - 1]

      isOnScreen = entry.isIntersecting

      if (!isDropped && entry.intersectionRatio >= DROP_RATIO) drop()

      pauseWhenUnseen()
    },
    { threshold: [0, DROP_RATIO] },
  )
  const sizes = new ResizeObserver(resize)

  measure()
  box.dataset.pile = 'waiting'
  visibility.observe(box)
  sizes.observe(box)
  document.addEventListener('visibilitychange', pauseWhenUnseen, {
    signal: listeners.signal,
  })
  window.addEventListener('scroll', followScroll, {
    passive: true,
    signal: listeners.signal,
  })
  document.fonts.ready.then(() => {
    if (!listeners.signal.aborted) sync()
  })

  function destroy() {
    listeners.abort()
    visibility.disconnect()
    sizes.disconnect()
    loop.pause(true)
    delete box.dataset.pile
    chips.forEach((chip) => {
      chip.style.transform = ''
      delete chip.dataset.held
    })
  }

  return { update, drop, shake, follow, destroy }
}
