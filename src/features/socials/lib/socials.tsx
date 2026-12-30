import { ButtonLink } from '@/shared/ui/button'
import { SOCIAL_ITEMS } from './constants'

export default function Socials() {
  return (
    <ul role="list" className="flex flex-wrap gap-2">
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
