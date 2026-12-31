import { cn } from '@/shared/utils'
import { EQUALIZER_DELAYS } from '../../constants'
import type { EqualizerProps } from '../../types'

export default function Equalizer({ className }: EqualizerProps) {
  return (
    <span
      aria-hidden
      className={cn('flex h-3.5 shrink-0 items-end gap-0.75', className)}
    >
      {EQUALIZER_DELAYS.map((delay) => (
        <span
          key={delay}
          style={{ animationDelay: delay }}
          className="bg-brand animate-equalize h-full w-0.75 origin-bottom"
        />
      ))}
    </span>
  )
}
