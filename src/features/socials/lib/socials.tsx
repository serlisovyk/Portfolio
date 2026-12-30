import Link from 'next/link'
import { SOCIAL_ITEMS } from './constants'

export default function Socials() {
  return (
    <article className="inline-flex items-center gap-2 sm:gap-4">
      {SOCIAL_ITEMS.map(({ title, href, icon }) => (
        <Link
          key={title}
          href={href}
          title={title}
          aria-label={title}
          target="_blank"
          rel="noopener noreferrer"
          className="border-outline bg-surface/70 text-foreground hover:border-accent hover:bg-surface hover:text-accent flex items-center justify-center rounded-sm border p-4 transition-[background-color,border-color,color,transform] duration-300 hover:scale-[1.05]"
        >
          {icon}
        </Link>
      ))}
    </article>
  )
}
