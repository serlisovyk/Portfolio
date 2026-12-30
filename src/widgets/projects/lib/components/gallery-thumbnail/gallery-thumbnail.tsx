import { useTranslations } from 'next-intl'
import ProjectPicture from '../project-picture'
import { PICTURE_SIZES } from '../../constants'
import type { GalleryThumbnailProps } from '../../types'

export default function GalleryThumbnail({
  slide,
  isSelected,
  onClick,
}: GalleryThumbnailProps) {
  const { src, caption, video } = slide

  const t = useTranslations('projects')

  return (
    <button
      type="button"
      aria-label={caption}
      aria-pressed={isSelected}
      onClick={onClick}
      className="ring-outline aria-pressed:ring-brand relative max-w-44 min-w-28 flex-1 cursor-pointer overflow-hidden rounded-xl opacity-60 ring-1 transition-[opacity,box-shadow] duration-300 hover:opacity-100 focus-visible:opacity-100 aria-pressed:opacity-100 aria-pressed:ring-3"
    >
      <ProjectPicture src={src} alt="" sizes={PICTURE_SIZES.thumbnail} />

      {video && (
        <span className="bg-primary absolute right-1.5 bottom-1.5 rounded-md px-1.5 py-0.5 text-xs font-semibold text-white">
          {t('video')}
        </span>
      )}
    </button>
  )
}
