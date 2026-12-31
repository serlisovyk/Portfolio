import { useTranslations } from 'next-intl'
import { FiHeadphones } from 'react-icons/fi'
import { Button } from '@/shared/ui'
import { useMusic } from './hooks'

export default function MusicButton() {
  const t = useTranslations('player')
  const { isPlaying, toggle } = useMusic()

  return (
    <Button onClick={toggle} className="noscript:hidden">
      <FiHeadphones size={20} aria-hidden />
      {isPlaying ? t('stop') : t('start')}
    </Button>
  )
}
