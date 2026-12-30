import { cn } from '@/shared/utils'
import type { BulletListProps } from './types'

export function BulletList({ items, className }: BulletListProps) {
  return (
    <ul className={cn('marker:text-brand list-disc space-y-2 pl-5', className)}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
