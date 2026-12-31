'use client'

import { useTranslations } from 'next-intl'
import { TRACKS, useMusic } from '@/features/music'
import { cn } from '@/shared/utils'
import PlayerBar from './components/player-bar'
import PlayerPanel from './components/player-panel'
import { useAttention, useDrawer } from './hooks'

export default function Player() {
  const t = useTranslations('player')
  const { isPlaying, trackIndex } = useMusic()
  const { rootRef, toggleRef, isOpen, toggleOpen } = useDrawer()
  const { isAttended, attentionProps } = useAttention()

  const isExpanded = isPlaying || isAttended || isOpen
  const isWide = isAttended && !isOpen
  const title = t(`tracks.${TRACKS[trackIndex].id}.title`)

  return (
    <aside
      ref={rootRef}
      aria-label={t('label')}
      {...attentionProps}
      className={cn(
        'bg-surface border-outline-strong ease-soft fixed bottom-3.5 left-3.5 z-40 overflow-hidden border shadow-2xl transition-[width,height,border-radius] duration-450 lg:bottom-5.5 lg:left-5.5 noscript:hidden',
        !isOpen && 'rounded-player h-17.5 w-17.5 lg:h-19 lg:w-19',
        !isOpen && isExpanded && 'w-62.5 lg:w-72.5',
        !isOpen && isWide && 'lg:w-122.5',
        isOpen && 'h-player-tall w-player-wide rounded-4xl',
      )}
    >
      <PlayerBar
        isOpen={isOpen}
        isExpanded={isExpanded}
        isWide={isWide}
        toggleRef={toggleRef}
        onToggle={toggleOpen}
      />
      <PlayerPanel isOpen={isOpen} />

      <p aria-live="polite" className="sr-only">
        {isPlaying && t('now-playing', { title })}
      </p>
    </aside>
  )
}
