import type { ReactNode } from 'react'

export interface HeadingTagProps {
  as: 'h1' | 'h2' | 'h3'
  children: ReactNode
  className?: string
}
