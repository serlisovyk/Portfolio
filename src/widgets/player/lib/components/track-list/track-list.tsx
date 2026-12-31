import { useTranslations } from 'next-intl'
import { TRACKS, useMusic } from '@/features/music'
import TrackItem from '../track-item'
import type { TrackListProps } from '../../types'

export default function TrackList({ isOpen }: TrackListProps) {
  const t = useTranslations('player')
  const { isPlaying, trackIndex, selectTrack } = useMusic()

  return (
    <ul
      role="list"
      aria-label={t('list')}
      className="-mx-2 min-h-28 flex-1 overflow-y-auto p-1"
    >
      {TRACKS.map((track, index) => (
        <TrackItem
          key={track.id}
          track={track}
          isCurrent={index === trackIndex}
          isSpinning={isOpen && isPlaying}
          onSelect={() => selectTrack(index)}
        />
      ))}
    </ul>
  )
}
