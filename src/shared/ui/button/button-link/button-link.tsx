import { cn } from '@/shared/utils'
import { ExternalLink } from '../../external-link'
import { BUTTON_BASE, BUTTON_SIZES, BUTTON_VARIANTS } from '../constants'
import type { ButtonLinkProps } from '../types'
import { isSameTabLink } from '../utils'

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  ...linkProps
}: ButtonLinkProps) {
  const Tag = isSameTabLink(linkProps.href) ? 'a' : ExternalLink

  return (
    <Tag
      {...linkProps}
      className={cn(
        BUTTON_BASE,
        BUTTON_VARIANTS[variant],
        BUTTON_SIZES[size],
        className,
      )}
    />
  )
}
