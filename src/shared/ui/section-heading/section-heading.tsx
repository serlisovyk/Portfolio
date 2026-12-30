import HeadingTag from '@/shared/ui/heading-tag'
import { cn } from '@/shared/utils'
import { SectionHeadingProps } from './types'

export default function SectionHeading({
  children,
  className,
}: SectionHeadingProps) {
  return (
    <HeadingTag
      as="h2"
      className={cn('text-title flex justify-center gap-3', className)}
    >
      {children}
    </HeadingTag>
  )
}
