import { cn } from '@/shared/utils'
import type { RecordProps } from '../../types'
import { getRecordGradient } from '../../utils'

export default function Record({ colors, isSpinning }: RecordProps) {
  return (
    <span
      aria-hidden
      style={{ backgroundImage: getRecordGradient(colors) }}
      className={cn(
        'grid size-11 shrink-0 place-items-center rounded-full',
        isSpinning && 'animate-record',
      )}
    >
      <span className="size-8 rounded-full border border-white/35" />
    </span>
  )
}
