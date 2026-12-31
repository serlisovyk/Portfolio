import type { PositionStore } from '../types'

export function createPositionStore(): PositionStore {
  let position = 0
  const listeners = new Set<() => void>()

  return {
    get: () => position,
    set: (seconds) => {
      position = seconds
      listeners.forEach((listener) => listener())
    },
    subscribe: (listener) => {
      listeners.add(listener)

      return () => {
        listeners.delete(listener)
      }
    },
  }
}
