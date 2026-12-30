import { cn } from '@/shared/utils'
import type { SegmentedControlProps } from './types'
import styles from './segmented-control.module.css'

export default function SegmentedControl<Value extends string>({
  label,
  options,
  value,
  onChange,
}: SegmentedControlProps<Value>) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        styles.group,
        'bg-surface-strong relative isolate flex w-fit max-w-full flex-wrap rounded-4xl p-1',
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
            'text-muted hover:text-foreground aria-pressed:text-foreground flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4.5 font-medium transition-colors duration-300',
          )}
        >
          {option.icon}
          {option.label}
        </button>
      ))}
    </div>
  )
}
