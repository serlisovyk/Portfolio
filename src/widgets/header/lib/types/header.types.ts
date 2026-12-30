import type { PropsWithChildren } from 'react'

export interface HeaderContactProps {
  className?: string
}

export interface HeaderMenuProps extends PropsWithChildren {
  label: string
}

export interface HeaderNavigationItemProps {
  href: string
  label: string
  isCurrent: boolean
}
