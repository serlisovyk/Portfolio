'use client'

import { useTranslations } from 'next-intl'
import { HEADER_SECTIONS } from '../../constants'
import { useCurrentSection } from '../../hooks'
import HeaderNavigationItem from '../header-navigation-item'

export default function HeaderNavigation() {
  const t = useTranslations('header')

  const currentSection = useCurrentSection()

  return (
    <ul className="menu:flex-row menu:gap-1.5 flex flex-col">
      {HEADER_SECTIONS.map((section) => (
        <HeaderNavigationItem
          key={section}
          href={`#${section}`}
          label={t(section)}
          isCurrent={section === currentSection}
        />
      ))}
    </ul>
  )
}
