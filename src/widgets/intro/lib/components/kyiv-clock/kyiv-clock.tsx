'use client'

import { useKyivTime } from '../../hooks'

export default function KyivClock() {
  const time = useKyivTime()

  return (
    <span className="min-w-clock inline-block">
      {time && (
        <>
          , <time dateTime={time}>{time}</time>
        </>
      )}
    </span>
  )
}
