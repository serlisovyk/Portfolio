import { useSyncExternalStore } from 'react'
import { CLOCK_REFRESH_MS } from '../constants'
import { formatKyivTime } from '../utils'

function subscribe(onTick: () => void) {
  const timer = setInterval(onTick, CLOCK_REFRESH_MS)

  return () => clearInterval(timer)
}

function getBrowserTime() {
  return formatKyivTime(new Date())
}

function getServerTime() {
  return null
}

export function useKyivTime() {
  return useSyncExternalStore(subscribe, getBrowserTime, getServerTime)
}
