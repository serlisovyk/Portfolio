import type { PositionStore } from '../../types'

export interface Engine {
  setPlaying: (isPlaying: boolean) => void
  setTrack: (index: number) => void
  setVolume: (volume: number) => void
  restart: () => void
  readLevels: (levels: Uint8Array<ArrayBuffer>) => void
  stop: () => void
}

export interface EngineOptions {
  position: PositionStore
  onTrackChange: (index: number) => void
}

export interface Score {
  chords: readonly (readonly number[])[]
  wave: OscillatorType
  cutoff: number
  hasDrums: boolean
  isDriving: boolean
}

export interface Synth {
  context: BaseAudioContext
  output: AudioNode
  noise: AudioBuffer
}

export interface Tone {
  frequency: number
  time: number
  duration: number
  gain: number
  wave: OscillatorType
  cutoff: number
  attack?: number
}

export interface Hit {
  time: number
  duration: number
  gain: number
  highpass: number
}

export interface Step {
  score: Score
  bpm: number
  index: number
  time: number
}
