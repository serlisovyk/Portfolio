import { cn } from '@/shared/utils'
import type { HeadingTagProps } from './types'

export default function HeadingTag({
  as: Tag,
  children,
  className,
}: HeadingTagProps) {
  return (
    <Tag
      className={cn(
        'tracking-heading font-semibold text-balance',
        className,
        'leading-heading',
      )}
    >
      {children}
    </Tag>
  )
}
