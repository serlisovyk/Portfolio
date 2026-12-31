export function isInOverlay(target: EventTarget | null) {
  return target instanceof Element && target.closest('dialog, [popover]') !== null
}
