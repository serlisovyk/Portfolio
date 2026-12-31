import { createContext } from 'react'
import type { Music } from '../types'

export const MusicContext = createContext<Music | null>(null)
