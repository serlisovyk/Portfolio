import { CHIP_SPACING } from '../constants'
import type { ChipBody } from '../types'

function clampShare(value: number) {
  return Math.min(1, Math.max(0, value))
}

function getClosestShares(first: ChipBody, second: ChipBody) {
  const firstX = first.tail.x - first.head.x
  const firstY = first.tail.y - first.head.y
  const secondX = second.tail.x - second.head.x
  const secondY = second.tail.y - second.head.y
  const betweenX = first.head.x - second.head.x
  const betweenY = first.head.y - second.head.y

  const firstSquare = firstX * firstX + firstY * firstY
  const secondSquare = secondX * secondX + secondY * secondY
  const product = firstX * secondX + firstY * secondY
  const firstBetween = firstX * betweenX + firstY * betweenY
  const secondBetween = secondX * betweenX + secondY * betweenY
  const determinant = firstSquare * secondSquare - product * product

  let along = 0.5

  if (determinant > 1e-4 * firstSquare * secondSquare) {
    along = clampShare(
      (product * secondBetween - secondSquare * firstBetween) / determinant,
    )
  }

  const secondShare = clampShare((product * along + secondBetween) / secondSquare)
  const firstShare = clampShare((product * secondShare - firstBetween) / firstSquare)

  return { firstShare, secondShare }
}

function areFarApart(first: ChipBody, second: ChipBody, reach: number) {
  return (
    Math.min(first.head.x, first.tail.x) - reach >
      Math.max(second.head.x, second.tail.x) ||
    Math.min(second.head.x, second.tail.x) - reach >
      Math.max(first.head.x, first.tail.x) ||
    Math.min(first.head.y, first.tail.y) - reach >
      Math.max(second.head.y, second.tail.y) ||
    Math.min(second.head.y, second.tail.y) - reach >
      Math.max(first.head.y, first.tail.y)
  )
}

function shift(body: ChipBody, share: number, pushX: number, pushY: number) {
  const headShare = (1 - share) / ((1 - share) ** 2 + share ** 2)
  const tailShare = share / ((1 - share) ** 2 + share ** 2)

  body.head.x += pushX * headShare
  body.head.y += pushY * headShare
  body.tail.x += pushX * tailShare
  body.tail.y += pushY * tailShare
}

export function separate(first: ChipBody, second: ChipBody) {
  const reach = first.radius + second.radius + CHIP_SPACING

  if (areFarApart(first, second, reach)) return

  const { firstShare, secondShare } = getClosestShares(first, second)

  let apartX =
    first.head.x +
    (first.tail.x - first.head.x) * firstShare -
    second.head.x -
    (second.tail.x - second.head.x) * secondShare
  let apartY =
    first.head.y +
    (first.tail.y - first.head.y) * firstShare -
    second.head.y -
    (second.tail.y - second.head.y) * secondShare
  let distance = Math.hypot(apartX, apartY)

  if (distance >= reach) return

  if (distance < 0.01) {
    apartX = 0
    apartY = -1
    distance = 1
  }

  const strength = ((reach - Math.min(distance, reach)) * 0.5) / distance

  shift(first, firstShare, apartX * strength, apartY * strength)
  shift(second, secondShare, -apartX * strength, -apartY * strength)
}
