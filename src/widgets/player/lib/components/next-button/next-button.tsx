import { useTranslations } from 'next-intl'
import { FiSkipForward } from 'react-icons/fi'
import { useMusic } from '@/features/music'
import IconButton from '../icon-button'

export default function NextButton() {
  const t = useTranslations('player')
  const { playNext } = useMusic()

  return (
    <IconButton aria-label={t('next')} onClick={playNext}>
      <FiSkipForward size={20} fill="currentColor" aria-hidden />
    </IconButton>
  )
}
