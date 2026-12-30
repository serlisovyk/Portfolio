export const BUTTON_BASE =
  'hover:border-foreground hover:bg-foreground hover:text-background inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full text-center font-semibold transition-colors duration-300'

export const BUTTON_VARIANTS = {
  primary: 'bg-primary text-white',
  outline: 'border-outline-strong text-foreground border',
} as const

export const BUTTON_SIZES = {
  md: 'min-h-13.5 px-7',
  sm: 'min-h-12 px-6',
  icon: 'size-13 shrink-0',
} as const
