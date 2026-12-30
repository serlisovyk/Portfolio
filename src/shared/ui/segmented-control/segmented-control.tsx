import { cn } from '@/shared/utils'
import { SEGMENTED_CONTROL_VARIANTS } from './constants'
import type { SegmentedControlProps } from './types'
import styles from './segmented-control.module.css'

export function SegmentedControl<Value extends string>({
  label,
  options,
  value,
  onChange,
  variant = 'track',
  className,
}: SegmentedControlProps<Value>) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        styles.group,
        'relative isolate flex w-fit max-w-full flex-wrap',
        SEGMENTED_CONTROL_VARIANTS[variant].group,
        className,
      )}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={cn(
            styles.option,
            'text-muted hover:text-foreground aria-pressed:text-foreground flex cursor-pointer items-center gap-2 rounded-full font-medium transition-colors duration-300',
            SEGMENTED_CONTROL_VARIANTS[variant].option,
          )}
        >
          {option.icon}
          {option.label}
        </button>
      ))}
    </div>
  )
}
