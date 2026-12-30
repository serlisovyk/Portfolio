import Image from 'next/image'
import type { ProjectPictureProps } from '../../types'

export default function ProjectPicture({ src, alt }: ProjectPictureProps) {
  return (
    <div
      data-picture
      className="bg-surface-strong relative aspect-8/5 overflow-hidden"
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 55vw, 100vw"
        className="object-cover"
      />
    </div>
  )
}
