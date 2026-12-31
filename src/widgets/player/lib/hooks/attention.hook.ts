import { useEffect, useRef, useState } from 'react'
import type { FocusEvent, PointerEvent } from 'react'
import { HOVER_LEAVE_DELAY } from '../constants'

export function useAttention() {
  const leaveTimerRef = useRef<number>(undefined)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  useEffect(() => () => window.clearTimeout(leaveTimerRef.current), [])

  function onPointerEnter(event: PointerEvent) {
    if (event.pointerType !== 'mouse') return

    window.clearTimeout(leaveTimerRef.current)
    setIsHovered(true)
  }

  function onPointerLeave() {
    leaveTimerRef.current = window.setTimeout(
      () => setIsHovered(false),
      HOVER_LEAVE_DELAY,
    )
  }

  function onFocus(event: FocusEvent) {
    if (event.target.matches(':focus-visible')) setIsFocused(true)
  }

  function onBlur(event: FocusEvent) {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false)
  }

  return {
    isAttended: isHovered || isFocused,
    attentionProps: { onPointerEnter, onPointerLeave, onFocus, onBlur },
  }
}
