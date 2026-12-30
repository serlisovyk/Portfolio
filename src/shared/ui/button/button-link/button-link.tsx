import { cn } from '@/shared/utils'
import { BUTTON_BASE, BUTTON_SIZES, BUTTON_VARIANTS } from '../constants'
import type { ButtonLinkProps } from '../types'

export default function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  ...linkProps
}: ButtonLinkProps) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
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
