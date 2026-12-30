import { useEffect, useState } from 'react'
import { CURRENT_SECTION_MARGIN, HEADER_SECTIONS } from '../constants'

export function useCurrentSection() {
  const [currentSection, setCurrentSection] = useState<string>()

  useEffect(() => {
    const sections = HEADER_SECTIONS.map((id) => document.getElementById(id)).filter(
      (section) => section !== null,
    )

    const crossing = new Set<Element>()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) crossing.add(target)
          else crossing.delete(target)
        })

        setCurrentSection(sections.findLast((section) => crossing.has(section))?.id)
      },
      { rootMargin: CURRENT_SECTION_MARGIN },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return currentSection
}
