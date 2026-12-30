import type { FocusEvent, MouseEvent } from 'react'
import { HEADER_MENU_ID } from '../constants'

export function closeOnLink({ target, currentTarget }: MouseEvent<HTMLElement>) {
  if (target instanceof Element && target.closest('a')) {
    currentTarget.hidePopover()
  }
}

export function closeOnTabOut({
  relatedTarget,
  currentTarget,
}: FocusEvent<HTMLElement>) {
  if (
    relatedTarget &&
    !currentTarget.contains(relatedTarget) &&
    relatedTarget.getAttribute('popovertarget') !== HEADER_MENU_ID
  ) {
    currentTarget.hidePopover()
  }
}
