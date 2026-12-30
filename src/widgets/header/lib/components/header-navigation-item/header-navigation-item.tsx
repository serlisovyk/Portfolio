import type { HeaderNavigationItemProps } from '../../types'

export default function HeaderNavigationItem({
  href,
  label,
  isCurrent,
}: HeaderNavigationItemProps) {
  return (
    <li>
      <a
        href={href}
        aria-current={isCurrent ? 'location' : undefined}
        className="text-foreground-soft hover:bg-surface-strong hover:text-foreground aria-[current=location]:bg-surface-strong aria-[current=location]:text-foreground menu:px-4.5 menu:py-2.5 max-menu:text-xl block rounded-full px-4 py-3 font-medium whitespace-nowrap transition-colors duration-300"
      >
        {label}
      </a>
    </li>
  )
}
