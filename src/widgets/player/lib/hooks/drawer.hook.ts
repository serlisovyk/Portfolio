import { useEffect, useRef, useState } from 'react'
import { isInOverlay } from '../utils'

export function useDrawer() {
  const rootRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    function focusToggle() {
      toggleRef.current?.focus({ preventScroll: true })
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape' || isInOverlay(event.target)) return

      focusToggle()
      setIsOpen(false)
    }

    function closeOnOutsidePress(event: PointerEvent) {
      const root = rootRef.current

      if (!(event.target instanceof Node) || !root || root.contains(event.target)) {
        return
      }

      if (root.querySelector(':focus-visible')) {
        event.preventDefault()
        focusToggle()
      }

      setIsOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    window.addEventListener('pointerdown', closeOnOutsidePress)

    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('pointerdown', closeOnOutsidePress)
    }
  }, [isOpen])

  return { rootRef, toggleRef, isOpen, toggleOpen: () => setIsOpen(!isOpen) }
}
