import { useTranslations } from 'next-intl'
import { FiVolume2 } from 'react-icons/fi'
import { useMusic } from '@/features/music'

export default function VolumeSlider() {
  const t = useTranslations('player')
  const { volume, setVolume } = useMusic()

  return (
    <label className="text-muted flex min-w-0 flex-1 items-center gap-2.5">
      <FiVolume2 size={20} aria-hidden className="shrink-0" />
      <input
        type="range"
        min={0}
        max={100}
        value={volume}
        aria-label={t('volume')}
        onChange={(event) => setVolume(Number(event.target.value))}
        className="accent-accent h-6 min-w-0 flex-1 cursor-pointer"
      />
    </label>
  )
}
