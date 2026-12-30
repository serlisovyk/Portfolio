import Image from 'next/image'
import type { ProjectPictureProps } from '../../types'

export default function ProjectPicture({ src, alt, sizes }: ProjectPictureProps) {
  return (
    <div className="bg-surface-strong relative aspect-8/5 overflow-hidden">
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </div>
  )
}
