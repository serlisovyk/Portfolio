import { useLayoutEffect, useRef } from 'react'
import { PHYSICS_QUERY } from '../constants'
import { createPile } from '../utils/pile.util'

export function usePile(filter: string, isExpanded: boolean, chosenIndex: number) {
  const boxRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const anchorRef = useRef<HTMLDivElement>(null)
  const pileRef = useRef<ReturnType<typeof createPile>>(undefined)

  useLayoutEffect(() => {
    const media = window.matchMedia(PHYSICS_QUERY)

    function restart() {
      pileRef.current?.destroy()
      pileRef.current = undefined

      const box = boxRef.current
      const list = listRef.current
      const anchor = anchorRef.current

      if (media.matches && box && list && anchor) {
        pileRef.current = createPile(box, list, anchor)
      }
    }

    restart()
    media.addEventListener('change', restart)

    return () => {
      media.removeEventListener('change', restart)
      pileRef.current?.destroy()
      pileRef.current = undefined
    }
  }, [])

  useLayoutEffect(() => {
    pileRef.current?.update()
  }, [filter, isExpanded])

  useLayoutEffect(() => {
    pileRef.current?.follow(chosenIndex)
  }, [chosenIndex])

  function shake() {
    pileRef.current?.shake()
  }

  function drop() {
    pileRef.current?.drop()
  }

  return { boxRef, listRef, anchorRef, shake, drop }
}
