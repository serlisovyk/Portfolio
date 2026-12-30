import { cn } from '@/shared/utils'
import type { TagsProps } from './types'

export default function Tags({ items, className }: TagsProps) {
  return (
    <ul role="list" className={cn('flex flex-wrap gap-2', className)}>
      {items.map((item) => (
        <li
          key={item}
          className="bg-surface-strong text-foreground rounded-full px-4 py-1.5 leading-snug font-medium"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
