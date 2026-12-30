export function withViewTransition(update: () => void) {
  const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!document.startViewTransition || isStill) {
    update()
    return
  }

  document.startViewTransition(update)
}
