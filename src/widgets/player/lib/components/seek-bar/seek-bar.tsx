import { useTranslations } from 'next-intl'
import { getDuration, TRACKS, useMusic, usePosition } from '@/features/music'
import { formatTime } from '../../utils'

export default function SeekBar() {
  const t = useTranslations('player')
  const { trackIndex, seek } = useMusic()
  const position = usePosition()
  const duration = getDuration(TRACKS[trackIndex].bpm)

  return (
    <div className="text-muted mt-3 flex shrink-0 items-center gap-3 text-sm tabular-nums">
      <span>{formatTime(position)}</span>
      <input
        type="range"
        min={0}
        max={duration}
        value={position}
        aria-label={t('seek')}
        aria-valuetext={`${formatTime(position)} / ${formatTime(duration)}`}
        onChange={(event) => seek(Number(event.target.value))}
        className="accent-accent h-6 min-w-0 flex-1 cursor-pointer"
      />
      <span>{formatTime(duration)}</span>
    </div>
  )
}
