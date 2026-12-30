import { ButtonLink } from '@/shared/ui'
import { cn } from '@/shared/utils'
import { SOCIAL_ITEMS } from './constants'
import type { SocialsProps } from './types'

export default function Socials({ className }: SocialsProps) {
  return (
    <ul role="list" className={cn('flex flex-wrap gap-2', className)}>
      {SOCIAL_ITEMS.map(({ title, href, icon }) => (
        <li key={title}>
          <ButtonLink
            variant="outline"
            size="icon"
            href={href}
            title={title}
            aria-label={title}
          >
            {icon}
          </ButtonLink>
        </li>
      ))}
    </ul>
  )
}
