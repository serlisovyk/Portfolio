import { useEffect, useRef, useState } from 'react'
import { LOAD_MARGIN, MASCOT_MODEL_URL } from '../constants'
import { loadModel } from '../utils'

export function useMascot() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current

    if (!canvas) return

    let isGone = false
    let stop: (() => void) | undefined

    const load = async () => {
      const context = canvas.getContext('webgl2', {
        powerPreference: 'high-performance',
      })

      if (!context) return

      try {
        const [{ startMascot }, model] = await Promise.all([
          import('../scene'),
          loadModel(MASCOT_MODEL_URL),
        ])

        if (isGone) return

        stop = await startMascot({
          canvas,
          context,
          model,
          onReady: () => setIsReady(true),
          onLost: () => setIsReady(false),
        })

        if (isGone) stop()
      } catch {
        setIsReady(false)
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return

        observer.disconnect()
        load()
      },
      { rootMargin: LOAD_MARGIN },
    )

    observer.observe(canvas)

    return () => {
      isGone = true
      observer.disconnect()
      stop?.()
    }
  }, [])

  return { canvasRef, isReady }
}
