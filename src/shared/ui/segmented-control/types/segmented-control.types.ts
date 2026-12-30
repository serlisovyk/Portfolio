import type { ReactNode } from 'react'

export interface SegmentedControlProps<Value extends string> {
  label: string
  options: readonly SegmentedControlOption<Value>[]
  value: Value
  onChange: (value: Value) => void
}

export interface SegmentedControlOption<Value extends string> {
  value: Value
  label: string
  icon?: ReactNode
}
