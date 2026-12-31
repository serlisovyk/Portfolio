import { prefersReducedMotion } from '@/shared/utils'

export function withViewTransition(update: () => void) {
  if (!document.startViewTransition || prefersReducedMotion()) {
    update()
    return
  }

  document.startViewTransition(update)
}
