import type { TRACKS } from '../constants'

export type Track = (typeof TRACKS)[number]

export type TrackId = Track['id']

export interface PositionStore {
  get: () => number
  set: (seconds: number) => void
  subscribe: (listener: () => void) => () => void
}

export interface Music {
  isPlaying: boolean
  trackIndex: number
  volume: number
  position: PositionStore
  toggle: () => void
  selectTrack: (index: number) => void
  playPrevious: () => void
  playNext: () => void
  seek: (seconds: number) => void
  setVolume: (volume: number) => void
  readLevels: (levels: Uint8Array<ArrayBuffer>) => void
}
