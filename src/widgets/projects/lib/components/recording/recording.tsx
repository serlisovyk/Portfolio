'use client'

import { useTranslations } from 'next-intl'
import { FiPause, FiPlay } from 'react-icons/fi'
import { useRecording } from '../../hooks'
import type { RecordingProps } from '../../types'

export default function Recording({ src }: RecordingProps) {
  const { videoRef, isPlaying, setIsPlaying, toggle } = useRecording()
  const t = useTranslations('projects')

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        preload="none"
        muted
        loop
        playsInline
        aria-hidden
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="absolute inset-0 size-full rounded-3xl object-cover"
      />

      <button
        type="button"
        aria-label={isPlaying ? t('pause') : t('play')}
        onClick={toggle}
        className="hover:bg-primary absolute top-3 right-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-black/75 text-white transition-colors duration-300"
      >
        {isPlaying && <FiPause size={18} aria-hidden />}
        {!isPlaying && <FiPlay size={18} aria-hidden />}
      </button>
    </>
  )
}
