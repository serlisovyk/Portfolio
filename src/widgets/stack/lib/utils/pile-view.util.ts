import { HEADROOM_MARGIN } from '../constants'
import type { Bounds, ChipBody } from '../types'
import { getCenter, turnUpright } from './body.util'

export function measureChip(chip: HTMLElement) {
  return {
    left: chip.offsetLeft,
    top: chip.offsetTop,
    width: chip.offsetWidth,
    height: chip.offsetHeight,
    isAway: getComputedStyle(chip).position === 'absolute',
  }
}

export function measureBounds(box: HTMLElement): Bounds {
  return {
    left: 0,
    right: box.clientWidth,
    top: 0,
    floor: box.clientHeight,
    headroom: parseFloat(getComputedStyle(box).paddingTop) - HEADROOM_MARGIN,
  }
}

export function placeChip(
  chip: HTMLElement,
  body: ChipBody,
  home: { left: number; top: number },
) {
  const { x, y } = getCenter(body)
  const angle = turnUpright(body)

  chip.style.transform = `translate(${x - body.width / 2 - home.left}px, ${y - body.height / 2 - home.top}px) rotate(${angle}rad)`
}

export function placeAnchor(anchor: HTMLElement, body: ChipBody) {
  const { x, y } = getCenter(body)
  const width = Math.abs(body.tail.x - body.head.x) + body.height
  const height = Math.abs(body.tail.y - body.head.y) + body.height

  Object.assign(anchor.style, {
    left: `${x - width / 2}px`,
    top: `${y - height / 2}px`,
    width: `${width}px`,
    height: `${height}px`,
  })
}
