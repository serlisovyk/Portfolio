import type { Hit, Synth, Tone } from '../types'

export function playNote({ context, output }: Synth, note: Tone) {
  const { frequency, time, duration, gain, wave, cutoff, attack = 0.01 } = note
  const oscillator = context.createOscillator()
  const filter = context.createBiquadFilter()
  const envelope = context.createGain()

  oscillator.type = wave
  oscillator.frequency.value = frequency
  filter.frequency.value = cutoff
  envelope.gain.setValueAtTime(0, time)
  envelope.gain.linearRampToValueAtTime(gain, time + attack)
  envelope.gain.exponentialRampToValueAtTime(0.0004, time + duration)

  oscillator.connect(filter).connect(envelope).connect(output)
  oscillator.start(time)
  oscillator.stop(time + duration + 0.05)
}

export function playHit({ context, output, noise }: Synth, hit: Hit) {
  const { time, duration, gain, highpass } = hit
  const source = context.createBufferSource()
  const filter = context.createBiquadFilter()
  const envelope = context.createGain()

  source.buffer = noise
  filter.type = 'highpass'
  filter.frequency.value = highpass
  envelope.gain.setValueAtTime(gain, time)
  envelope.gain.exponentialRampToValueAtTime(0.0004, time + duration)

  source.connect(filter).connect(envelope).connect(output)
  source.start(time)
  source.stop(time + duration)
}

export function playKick({ context, output }: Synth, time: number) {
  const oscillator = context.createOscillator()
  const envelope = context.createGain()

  oscillator.frequency.setValueAtTime(120, time)
  oscillator.frequency.exponentialRampToValueAtTime(42, time + 0.12)
  envelope.gain.setValueAtTime(0.42, time)
  envelope.gain.exponentialRampToValueAtTime(0.0005, time + 0.28)

  oscillator.connect(envelope).connect(output)
  oscillator.start(time)
  oscillator.stop(time + 0.3)
}
