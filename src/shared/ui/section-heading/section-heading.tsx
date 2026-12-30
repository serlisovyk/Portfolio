import HeadingTag from '@/shared/ui/heading-tag'
import type { SectionHeadingProps } from './types'

export default function SectionHeading({
  children,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-heading">
      <HeadingTag as="h2" className="text-title">
        {children}
      </HeadingTag>

      {description && (
        <p className="text-lead text-foreground-soft mt-5 max-w-2xl">
          {description}
        </p>
      )}
    </div>
  )
}
