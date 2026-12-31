import { useSyncExternalStore } from 'react'
import { useMusic } from './music.hook'

export function usePosition() {
  const { position } = useMusic()

  return useSyncExternalStore(
    position.subscribe,
    () => Math.floor(position.get()),
    () => 0,
  )
}
