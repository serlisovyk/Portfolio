export const SEGMENTED_CONTROL_VARIANTS = {
  track: {
    group: 'bg-surface-strong before:bg-background rounded-4xl p-1 before:absolute',
    option: 'aria-pressed:bg-background min-h-11 px-4.5',
  },
  plain: {
    group: 'before:bg-surface-strong gap-0.5 before:absolute',
    option:
      'aria-pressed:bg-surface-strong min-h-10 min-w-11 justify-center px-3 text-sm aria-pressed:font-semibold',
  },
} as const
