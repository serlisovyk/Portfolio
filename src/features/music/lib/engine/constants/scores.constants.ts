import type { TrackId } from '../../types'
import type { Score } from '../types'

export const SCORES: Record<TrackId, Score> = {
  'evening-code': {
    chords: [
      [57, 60, 64, 67],
      [53, 57, 60, 64],
      [48, 52, 55, 59],
      [55, 59, 62, 64],
    ],
    wave: 'triangle',
    cutoff: 900,
    hasDrums: true,
    isDriving: false,
  },
  riverside: {
    chords: [
      [50, 57, 60, 65],
      [46, 53, 57, 62],
      [53, 60, 64, 69],
      [48, 55, 60, 64],
    ],
    wave: 'sine',
    cutoff: 1200,
    hasDrums: false,
    isDriving: false,
  },
  'first-deploy': {
    chords: [
      [52, 59, 62, 67],
      [57, 60, 64, 69],
      [50, 57, 60, 66],
      [55, 59, 62, 66],
    ],
    wave: 'triangle',
    cutoff: 1300,
    hasDrums: true,
    isDriving: false,
  },
  'quiet-mode': {
    chords: [
      [48, 55, 59, 64],
      [45, 52, 55, 60],
      [53, 57, 60, 64],
      [43, 50, 55, 59],
    ],
    wave: 'sine',
    cutoff: 1800,
    hasDrums: false,
    isDriving: false,
  },
  'night-train': {
    chords: [
      [45, 52, 57, 60],
      [41, 48, 53, 57],
      [48, 55, 60, 64],
      [43, 50, 55, 59],
    ],
    wave: 'sawtooth',
    cutoff: 620,
    hasDrums: true,
    isDriving: true,
  },
}
