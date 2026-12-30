import type { Project, Slide } from '../types'

export function getSlide({ id, name }: Project, caption: string, number = 1): Slide {
  return {
    src: `/pet-projects/${id}/${number}.webp`,
    alt: `${name}: ${caption}`,
    caption,
  }
}

export function getPictures(project: Project, captions: string[]) {
  return captions.map((caption, index) => getSlide(project, caption, index + 1))
}
