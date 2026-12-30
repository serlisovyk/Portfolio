'use client'

import { useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'
import { FiSun as Sun, FiMoon as Moon } from 'react-icons/fi'
import { THEME_DARK, THEME_LIGHT } from '@/shared/theme'
import { Button } from '@/shared/ui'

export default function ThemeToggle() {
  const t = useTranslations('common')

  const { theme, setTheme } = useTheme()

  const isDarkTheme = theme !== THEME_LIGHT

  const currentTheme = isDarkTheme ? THEME_DARK : THEME_LIGHT

  const nextTheme = isDarkTheme ? THEME_LIGHT : THEME_DARK

  const toggleTheme = () => setTheme(nextTheme)

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      aria-label={`${t('toggle-theme')}: ${currentTheme}`}
      aria-pressed={isDarkTheme}
      data-theme={currentTheme}
      data-next-theme={nextTheme}
      title={`${t('toggle-theme')}: ${currentTheme}`}
    >
      <Sun
        size={22}
        aria-hidden
        className="absolute transition-[opacity,rotate,scale] duration-300 dark:scale-85 dark:rotate-20 dark:opacity-0"
      />
      <Moon
        size={22}
        aria-hidden
        className="absolute scale-85 -rotate-20 opacity-0 transition-[opacity,rotate,scale] duration-300 dark:scale-100 dark:rotate-0 dark:opacity-100"
      />
    </Button>
  )
}
