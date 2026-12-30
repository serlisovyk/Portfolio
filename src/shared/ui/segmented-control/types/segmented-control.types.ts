import type { ReactNode } from 'react'
import type { SEGMENTED_CONTROL_VARIANTS } from '../constants'

export type SegmentedControlVariant = keyof typeof SEGMENTED_CONTROL_VARIANTS

export interface SegmentedControlProps<Value extends string> {
  label: string
  options: readonly SegmentedControlOption<Value>[]
  value: Value
  onChange: (value: Value) => void
  variant?: SegmentedControlVariant
  className?: string
}

export interface SegmentedControlOption<Value extends string> {
  value: Value
  label: string
  icon?: ReactNode
}
