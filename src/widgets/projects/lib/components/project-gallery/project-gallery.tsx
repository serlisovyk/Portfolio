'use client'

import { useTranslations } from 'next-intl'
import ArrowButton from '../arrow-button'
import GalleryThumbnail from '../gallery-thumbnail'
import ProjectPicture from '../project-picture'
import { PICTURE_SIZES } from '../../constants'
import { useSlides } from '../../hooks'
import type { SlidesProps } from '../../types'

export default function ProjectGallery({ slides }: SlidesProps) {
  const { index, setIndex, showPrevious, showNext } = useSlides(slides.length)
  const t = useTranslations('projects')

  const { src, alt, caption } = slides[index]
  const counter = t('counter', {
    caption,
    current: index + 1,
    total: slides.length,
  })

  return (
    <>
      <div data-picture className="relative">
        <div className="border-outline overflow-hidden rounded-3xl border">
          <ProjectPicture src={src} alt={alt} sizes={PICTURE_SIZES.stage} />
        </div>

        <ArrowButton
          direction="previous"
          onClick={showPrevious}
          className="absolute top-1/2 left-3 -translate-y-1/2"
        />
        <ArrowButton
          direction="next"
          onClick={showNext}
          className="absolute top-1/2 right-3 -translate-y-1/2"
        />

        <p
          aria-live="polite"
          className="pointer-events-none absolute bottom-3 left-3 max-w-11/12 rounded-full bg-black/75 px-4 py-1.5 text-sm text-white lg:text-base"
        >
          {counter}
        </p>
      </div>

      <div className="mt-1.5 flex gap-3 overflow-x-auto p-1.5">
        {slides.map((slide, position) => (
          <GalleryThumbnail
            key={slide.caption}
            slide={slide}
            isSelected={position === index}
            onClick={() => setIndex(position)}
          />
        ))}
      </div>
    </>
  )
}
