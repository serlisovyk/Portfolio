import { useTranslations } from 'next-intl'
import { FiPause, FiPlay } from 'react-icons/fi'
import { useMusic } from '@/features/music'
import { cn } from '@/shared/utils'
import type { PlayButtonProps } from '../../types'

export default function PlayButton({ className }: PlayButtonProps) {
  const t = useTranslations('player')
  const { isPlaying, toggle } = useMusic()

  return (
    <button
      type="button"
      aria-label={isPlaying ? t('pause') : t('start')}
      onClick={toggle}
      className={cn(
        'bg-primary hover:bg-foreground hover:text-background grid shrink-0 cursor-pointer place-items-center rounded-full text-white transition-colors duration-300',
        className,
      )}
    >
      {isPlaying && <FiPause size={22} fill="currentColor" aria-hidden />}
      {!isPlaying && <FiPlay size={22} fill="currentColor" aria-hidden />}
    </button>
  )
}
