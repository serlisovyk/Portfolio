import { useEffect, useRef, useState } from 'react'
import { CITY_SHOWN_PART } from '../constants'
import type { CityDrawing } from '../types'

export function useCityDrawing() {
  const cityRef = useRef<HTMLDivElement>(null)
  const [drawing, setDrawing] = useState<CityDrawing>()
  const [isOnScreen, setIsOnScreen] = useState(false)

  useEffect(() => {
    const city = cityRef.current

    if (!city) return

    let isFirstReport = true

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsOnScreen(entry.isIntersecting)

        if (isFirstReport && !entry.isIntersecting) setDrawing('waiting')
        isFirstReport = false

        if (entry.intersectionRatio >= CITY_SHOWN_PART) {
          setDrawing((current) => current && 'started')
        }
      },
      { threshold: [0, CITY_SHOWN_PART] },
    )

    observer.observe(city)

    return () => observer.disconnect()
  }, [])

  return { cityRef, drawing, isOnScreen }
}
