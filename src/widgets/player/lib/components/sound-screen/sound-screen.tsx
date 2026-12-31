import { useTranslations } from 'next-intl'
import { TRACKS, useMusic } from '@/features/music'
import { useSoundScreen } from '../../hooks'
import type { SoundScreenProps } from '../../types'
import { getScreenGradient } from '../../utils'

export default function SoundScreen({ isOpen }: SoundScreenProps) {
  const t = useTranslations('player')
  const { trackIndex } = useMusic()
  const canvasRef = useSoundScreen(isOpen)
  const { id, colors } = TRACKS[trackIndex]

  return (
    <div
      style={{ backgroundImage: getScreenGradient(colors) }}
      className="h-player-screen relative shrink-0 overflow-hidden rounded-2xl"
    >
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />
      <p className="absolute top-3.5 left-4.5 text-xl font-semibold tracking-tight text-white">
        {t(`tracks.${id}.title`)}
      </p>
    </div>
  )
}
