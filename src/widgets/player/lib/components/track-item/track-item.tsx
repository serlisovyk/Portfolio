import { useTranslations } from 'next-intl'
import { getDuration } from '@/features/music'
import { cn } from '@/shared/utils'
import Equalizer from '../equalizer'
import Record from '../record'
import type { TrackItemProps } from '../../types'
import { formatTime } from '../../utils'

export default function TrackItem({
  track,
  isCurrent,
  isSpinning,
  onSelect,
}: TrackItemProps) {
  const t = useTranslations('player')
  const { id, bpm, colors } = track

  return (
    <li>
      <button
        type="button"
        aria-current={isCurrent}
        onClick={onSelect}
        className="hover:bg-surface-strong flex w-full cursor-pointer items-center gap-3.5 rounded-2xl p-1.5 text-left leading-snug transition-colors duration-300"
      >
        <Record colors={colors} isSpinning={isSpinning} />

        <span className="min-w-0 flex-1">
          <span
            className={cn(
              'block font-medium',
              isCurrent && 'text-accent font-semibold',
            )}
          >
            {t(`tracks.${id}.title`)}
          </span>
          <span className="text-muted block text-sm">
            {t('tempo', { style: t(`tracks.${id}.style`), bpm })}
          </span>
        </span>

        {isCurrent && isSpinning && <Equalizer />}

        <span className="text-muted text-sm tabular-nums">
          {formatTime(getDuration(bpm))}
        </span>
      </button>
    </li>
  )
}
