import type { ComponentProps } from 'react'
import type { BUTTON_SIZES, BUTTON_VARIANTS } from '../constants'

export type ButtonVariant = keyof typeof BUTTON_VARIANTS

export type ButtonSize = keyof typeof BUTTON_SIZES

export interface ButtonProps extends ComponentProps<'button'> {
  variant?: ButtonVariant
  size?: ButtonSize
}

export interface ButtonLinkProps extends ComponentProps<'a'> {
  href: string
  variant?: ButtonVariant
  size?: ButtonSize
}
