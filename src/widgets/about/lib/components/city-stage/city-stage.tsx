'use client'

import { useCityDrawing } from '../../hooks'
import type { CityStageProps } from '../../types'

export default function CityStage({ children }: CityStageProps) {
  const { cityRef, drawing, isOnScreen } = useCityDrawing()

  return (
    <div
      ref={cityRef}
      data-waiting={drawing === 'waiting' || undefined}
      data-drawing={drawing === 'started' || undefined}
      data-lit={(isOnScreen && drawing !== 'waiting') || undefined}
      className="group motion-safe:data-waiting:opacity-0"
    >
      {children}
    </div>
  )
}
