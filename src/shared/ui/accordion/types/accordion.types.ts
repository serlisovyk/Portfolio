import type { ReactNode } from 'react'

export interface AccordionProps {
  name: string
  items: readonly AccordionItem[]
  isFirstOpen?: boolean
}

export interface AccordionItem {
  title: string
  content: ReactNode
}
