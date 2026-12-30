'use client'

import { useTranslations } from 'next-intl'
import { cn } from '@/shared/utils'
import ArrowButton from '../arrow-button'
import ProjectPicture from '../project-picture'
import { PICTURE_SIZES } from '../../constants'
import { useSlides } from '../../hooks'
import type { SlidesProps } from '../../types'

export default function CardGallery({ slides }: SlidesProps) {
  const { index, showPrevious, showNext } = useSlides(slides.length)
  const t = useTranslations('projects')

  const { src, alt, caption } = slides[index]

  return (
    <div data-picture className="relative">
      <ProjectPicture src={src} alt={alt} sizes={PICTURE_SIZES.card} />

      <div aria-hidden className="absolute bottom-6 left-4 flex gap-1.5">
        {slides.map((slide, position) => (
          <span
            key={slide.src}
            className={cn(
              'size-2 rounded-full bg-white/80 ring-1 ring-black/30 transition-[width] duration-300',
              position === index && 'bg-brand w-6',
            )}
          />
        ))}
      </div>

      <ArrowButton
        direction="previous"
        onClick={showPrevious}
        className="absolute right-16 bottom-3 z-10 pointer-fine:size-9"
      />
      <ArrowButton
        direction="next"
        onClick={showNext}
        className="absolute right-3 bottom-3 z-10 pointer-fine:right-4 pointer-fine:size-9"
      />

      <p aria-live="polite" className="sr-only">
        {t('counter', { caption, current: index + 1, total: slides.length })}
      </p>
    </div>
  )
}
