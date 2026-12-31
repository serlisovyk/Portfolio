import { useTranslations } from 'next-intl'
import { FiSkipBack } from 'react-icons/fi'
import { useMusic } from '@/features/music'
import IconButton from '../icon-button'
import NextButton from '../next-button'
import PlayButton from '../play-button'
import VolumeSlider from '../volume-slider'

export default function Controls() {
  const t = useTranslations('player')
  const { playPrevious } = useMusic()

  return (
    <div className="my-1.5 flex shrink-0 items-center gap-1.5">
      <IconButton aria-label={t('previous')} onClick={playPrevious}>
        <FiSkipBack size={20} fill="currentColor" aria-hidden />
      </IconButton>
      <PlayButton className="size-12" />
      <NextButton />

      <div className="ml-2.5 flex min-w-0 flex-1 items-center pr-1.5">
        <VolumeSlider />
      </div>
    </div>
  )
}
