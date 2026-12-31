import { useEffect, useRef, useState } from 'react'
import type { Engine, EngineOptions } from '../engine/types'

export function useEngine() {
  const contextRef = useRef<AudioContext>(null)
  const isLoadingRef = useRef(false)
  const [engine, setEngine] = useState<Engine | null>(null)

  useEffect(() => () => engine?.stop(), [engine])

  useEffect(
    () => () => {
      contextRef.current?.close()
      contextRef.current = null
      isLoadingRef.current = false
    },
    [],
  )

  function wake(options: EngineOptions, onFail: () => void) {
    const context = contextRef.current ?? new AudioContext()

    contextRef.current = context
    context.resume()

    if (isLoadingRef.current) return

    isLoadingRef.current = true

    import('../engine')
      .then(({ createEngine }) => {
        if (context.state !== 'closed') setEngine(createEngine(context, options))
      })
      .catch(() => {
        isLoadingRef.current = false
        onFail()
      })
  }

  return { engine, wake }
}
