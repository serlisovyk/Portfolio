import { useEffect, useRef } from 'react'
import { useMusic } from '@/features/music'
import { prefersReducedMotion } from '@/shared/utils'
import { BARS } from '../constants'
import { drawBars } from '../utils'

export function useSoundScreen(isOpen: boolean) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { isPlaying, readLevels } = useMusic()

  useEffect(() => {
    const canvas = canvasRef.current

    if (!canvas || !isOpen) return

    const levels = new Uint8Array(BARS.levels)
    const isMoving = isPlaying && !prefersReducedMotion()

    let frame = requestAnimationFrame(function draw(time) {
      if (isMoving) readLevels(levels)

      drawBars(canvas, levels, time, isMoving)

      if (isMoving) frame = requestAnimationFrame(draw)
    })

    return () => cancelAnimationFrame(frame)
  }, [isOpen, isPlaying, readLevels])

  return canvasRef
}
