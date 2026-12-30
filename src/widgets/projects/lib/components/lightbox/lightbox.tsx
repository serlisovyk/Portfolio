import { useTranslations } from 'next-intl'
import { FiX } from 'react-icons/fi'
import ArrowButton from '../arrow-button'
import ProjectPicture from '../project-picture'
import Recording from '../recording'
import { PICTURE_SIZES } from '../../constants'
import type { LightboxProps } from '../../types'
import { closeByBackdrop, turnByKey } from '../../utils'

export default function Lightbox({
  ref,
  slide,
  counter,
  onClose,
  onPrevious,
  onNext,
}: LightboxProps) {
  const t = useTranslations('projects')

  return (
    <dialog
      ref={ref}
      aria-label={t('viewer')}
      onClose={onClose}
      onClick={closeByBackdrop}
      onKeyDown={(event) => turnByKey(event, onPrevious, onNext)}
      className="m-0 h-dvh max-h-none w-screen max-w-none flex-col items-center justify-center gap-4 bg-transparent text-white backdrop:bg-black/90 open:flex"
    >
      {slide && (
        <>
          <form method="dialog" className="absolute top-4 right-4">
            <button
              aria-label={t('close')}
              className="hover:bg-primary grid size-11 cursor-pointer place-items-center rounded-full bg-black/75 transition-colors duration-300"
            >
              <FiX size={22} aria-hidden />
            </button>
          </form>

          <div className="w-viewer relative">
            <div className="overflow-hidden rounded-2xl">
              <ProjectPicture
                src={slide.src}
                alt={slide.alt}
                sizes={PICTURE_SIZES.viewer}
              />
            </div>

            {slide.video && <Recording key={slide.video} src={slide.video} />}
          </div>

          <p aria-live="polite" className="px-4 text-center">
            {counter}
          </p>

          <ArrowButton
            direction="previous"
            onClick={onPrevious}
            className="absolute top-1/2 left-2 -translate-y-1/2 lg:left-4"
          />
          <ArrowButton
            direction="next"
            onClick={onNext}
            className="absolute top-1/2 right-2 -translate-y-1/2 lg:right-4"
          />
        </>
      )}
    </dialog>
  )
}
