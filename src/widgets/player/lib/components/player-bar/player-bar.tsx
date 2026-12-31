import { useTranslations } from 'next-intl'
import { FiChevronUp } from 'react-icons/fi'
import { TRACKS, useMusic } from '@/features/music'
import { cn } from '@/shared/utils'
import Equalizer from '../equalizer'
import IconButton from '../icon-button'
import NextButton from '../next-button'
import PlayButton from '../play-button'
import VolumeSlider from '../volume-slider'
import { PANEL_ID } from '../../constants'
import type { PlayerBarProps } from '../../types'

export default function PlayerBar({
  isOpen,
  isExpanded,
  isWide,
  toggleRef,
  onToggle,
}: PlayerBarProps) {
  const t = useTranslations('player')
  const { isPlaying, trackIndex } = useMusic()

  return (
    <div className="absolute inset-x-0 bottom-0 flex h-17 items-center gap-2 px-1.5 lg:h-18.5 lg:gap-3.5 lg:px-2.25">
      <PlayButton className="size-14" />

      <div
        className={cn(
          'min-w-0 flex-1 leading-tight transition-opacity duration-200',
          !isExpanded && 'opacity-0',
        )}
      >
        <p className="truncate font-semibold">
          {t(`tracks.${TRACKS[trackIndex].id}.title`)}
        </p>

        {isPlaying && <Equalizer className="mt-1.5" />}
      </div>

      <div
        inert={!isWide}
        className={cn(
          'ease-soft flex w-0 shrink-0 items-center gap-2 overflow-hidden opacity-0 transition-[width,opacity] duration-450 max-lg:hidden',
          isWide && 'w-49 px-1.5 opacity-100',
        )}
      >
        <NextButton />
        <VolumeSlider />
      </div>

      <IconButton
        ref={toggleRef}
        inert={!isExpanded}
        aria-label={t('list')}
        aria-expanded={isOpen}
        aria-controls={PANEL_ID}
        onClick={onToggle}
        className="size-11.5"
      >
        <FiChevronUp
          size={22}
          aria-hidden
          className={cn('transition-[rotate] duration-300', isOpen && 'rotate-180')}
        />
      </IconButton>
    </div>
  )
}
