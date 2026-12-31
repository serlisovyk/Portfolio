import { useContext } from 'react'
import { MusicContext } from '../contexts/music.context'

export function useMusic() {
  const music = useContext(MusicContext)

  if (!music) throw new Error('useMusic needs a MusicProvider above')

  return music
}
