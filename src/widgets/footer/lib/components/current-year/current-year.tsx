'use client'

import { useSyncExternalStore } from 'react'
import type { CurrentYearProps } from '../../types'

const subscribe = () => () => {}
const getBrowserYear = () => new Date().getFullYear()

// The page is static: without the browser the year stays the one of the build.
export default function CurrentYear({ buildYear }: CurrentYearProps) {
  const year = useSyncExternalStore(subscribe, getBrowserYear, () => buildYear)

  return <time dateTime={String(year)}>{year}</time>
}
