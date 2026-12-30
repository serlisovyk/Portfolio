import { cn } from '@/shared/utils'
import { BUTTON_BASE, BUTTON_SIZES, BUTTON_VARIANTS } from './constants'
import type { ButtonProps } from './types'

export default function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...buttonProps
}: ButtonProps) {
  return (
    <button
      type="button"
      {...buttonProps}
      className={cn(
        BUTTON_BASE,
        BUTTON_VARIANTS[variant],
        BUTTON_SIZES[size],
        className,
      )}
    />
  )
}
