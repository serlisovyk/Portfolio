import type { PropsWithChildren } from 'react'
import { MusicContext } from './contexts/music.context'
import { useMusicControls } from './hooks'

export default function MusicProvider({ children }: PropsWithChildren) {
  const music = useMusicControls()

  return <MusicContext value={music}>{children}</MusicContext>
}
