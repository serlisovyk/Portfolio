import type { ComponentProps } from 'react'

export interface ExternalLinkProps extends ComponentProps<'a'> {
  href: string
}
