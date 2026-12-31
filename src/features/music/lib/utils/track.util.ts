import { BARS_PER_TRACK, TRACKS } from '../constants'

export function getDuration(bpm: number) {
  return Math.round((BARS_PER_TRACK * 4 * 60) / bpm)
}

export function getTrackIndex(index: number) {
  return (index + TRACKS.length) % TRACKS.length
}
