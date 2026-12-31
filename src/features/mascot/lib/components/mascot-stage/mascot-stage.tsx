'use client'

import { cn } from '@/shared/utils'
import { useMascot } from '../../hooks'
import type { MascotStageProps } from '../../types'

export default function MascotStage({ children }: MascotStageProps) {
  const { canvasRef, isReady } = useMascot()

  return (
    <>
      <div
        className={cn(
          'transition-opacity duration-75',
          isReady && 'opacity-0 delay-500',
        )}
      >
        {children}
      </div>

      <canvas
        ref={canvasRef}
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-0 size-full touch-pan-y opacity-0 transition-opacity duration-500',
          isReady &&
            'pointer-events-auto cursor-grab opacity-100 active:cursor-grabbing',
        )}
      />
    </>
  )
}
