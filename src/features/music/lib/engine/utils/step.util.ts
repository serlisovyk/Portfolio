import { ARPEGGIO, STEPS_PER_BAR, SWING } from '../constants'
import type { Step, Synth } from '../types'
import { playHit, playKick, playNote } from './instruments.util'

export function getStepDuration(bpm: number) {
  return 60 / bpm / 4
}

function getFrequency(midiNote: number) {
  return 440 * 2 ** ((midiNote - 69) / 12)
}

function getPosition({ score, index }: Step) {
  const bar = Math.floor(index / STEPS_PER_BAR)
  const chord = score.chords[bar % score.chords.length].map(getFrequency)

  return { bar, chord, beat: index % STEPS_PER_BAR }
}

function playChord(synth: Synth, step: Step) {
  const { score, bpm, time } = step
  const { chord, beat } = getPosition(step)
  const sixteenth = getStepDuration(bpm)

  if (beat === 0) {
    chord.forEach((frequency) => {
      const pad = { time, duration: sixteenth * 17, wave: score.wave }

      playNote(synth, {
        ...pad,
        frequency,
        gain: 0.075,
        cutoff: score.cutoff,
        attack: score.isDriving ? 0.03 : 0.5,
      })
      playNote(synth, {
        ...pad,
        frequency: frequency * 1.004,
        gain: 0.05,
        cutoff: score.cutoff * 0.8,
        attack: 0.6,
      })
    })
  }

  if (beat === 0 || beat === 10) {
    playNote(synth, {
      frequency: chord[0] / 2,
      time,
      duration: sixteenth * 7,
      gain: 0.17,
      wave: 'sine',
      cutoff: 500,
    })
  }
}

function playMelody(synth: Synth, step: Step) {
  const { score, bpm, index, time } = step
  const { bar, chord, beat } = getPosition(step)
  const chance = (index * 7 + bar * 3) % 11

  if (beat % 2 !== 0 || (!score.isDriving && chance <= 3)) return

  const octave = chance > 7 ? 4 : 2
  const swing = beat % 4 ? getStepDuration(bpm) * SWING : 0

  playNote(synth, {
    frequency: chord[ARPEGGIO[(beat / 2 + bar) % ARPEGGIO.length]] * octave,
    time: time + swing,
    duration: score.hasDrums ? 0.55 : 1.6,
    gain: 0.05,
    wave: 'triangle',
    cutoff: 2600,
  })
}

function playDrums(synth: Synth, step: Step) {
  const { bpm, time } = step
  const { bar, beat } = getPosition(step)

  if (beat === 0 || beat === 8 || (beat === 11 && bar % 2)) playKick(synth, time)

  if (beat === 4 || beat === 12) {
    playHit(synth, { time, duration: 0.16, gain: 0.09, highpass: 1700 })
  }

  if (beat % 2 !== 0) return

  const isOffbeat = beat % 4 !== 0
  const swing = isOffbeat ? getStepDuration(bpm) * SWING : 0

  playHit(synth, {
    time: time + swing,
    duration: 0.05,
    gain: isOffbeat ? 0.018 : 0.03,
    highpass: 7500,
  })
}

export function playStep(synth: Synth, step: Step) {
  playChord(synth, step)
  playMelody(synth, step)

  if (step.score.hasDrums) playDrums(synth, step)
}
