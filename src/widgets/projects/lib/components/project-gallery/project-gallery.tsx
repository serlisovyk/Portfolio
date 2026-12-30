'use client'

import { useRef, useState, type MouseEvent } from 'react'
import { useTranslations } from 'next-intl'
import { flushSync } from 'react-dom'
import ArrowButton from '../arrow-button'
import GalleryThumbnail from '../gallery-thumbnail'
import Lightbox from '../lightbox'
import ProjectPicture from '../project-picture'
import Recording from '../recording'
import { PICTURE_SIZES } from '../../constants'
import { useSlides } from '../../hooks'
import type { SlidesProps } from '../../types'

export default function ProjectGallery({ slides }: SlidesProps) {
  const { index, setIndex, showPrevious, showNext } = useSlides(slides.length)
  const [isOpen, setIsOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const t = useTranslations('projects')

  const { src, alt, caption, video } = slides[index]
  const counter = t('counter', {
    caption,
    current: index + 1,
    total: slides.length,
  })

  function open(event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.focus()
    flushSync(() => setIsOpen(true))
    dialogRef.current?.showModal()
  }

  return (
    <>
      <div data-picture className="relative">
        <div className="border-outline overflow-hidden rounded-3xl border">
          <ProjectPicture src={src} alt={alt} sizes={PICTURE_SIZES.stage} />
        </div>

        {video && !isOpen && <Recording key={video} src={video} />}

        <button
          type="button"
          aria-label={t('open')}
          onClick={open}
          className="absolute inset-0 cursor-zoom-in rounded-3xl"
        />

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

      <Lightbox
        ref={dialogRef}
        slide={isOpen ? slides[index] : undefined}
        counter={counter}
        onClose={() => setIsOpen(false)}
        onPrevious={showPrevious}
        onNext={showNext}
      />
    </>
  )
}
