import { ECHO, FADE } from '../constants'

export function createGraph(context: BaseAudioContext) {
  const compressor = context.createDynamicsCompressor()
  const delay = context.createDelay(1)
  const feedback = context.createGain()
  const analyser = context.createAnalyser()
  const master = context.createGain()

  delay.delayTime.value = ECHO.time
  feedback.gain.value = ECHO.feedback
  analyser.fftSize = 128
  analyser.smoothingTimeConstant = 0.82

  delay.connect(feedback).connect(delay)
  feedback.connect(compressor)
  compressor.connect(analyser).connect(master).connect(context.destination)

  function createTake() {
    const take = context.createGain()

    take.gain.setValueAtTime(0, context.currentTime)
    take.gain.linearRampToValueAtTime(1, context.currentTime + FADE.in)
    take.connect(compressor)
    take.connect(delay)

    return take
  }

  function dropTake(take: GainNode) {
    take.gain.cancelScheduledValues(context.currentTime)
    take.gain.setValueAtTime(take.gain.value, context.currentTime)
    take.gain.linearRampToValueAtTime(0, context.currentTime + FADE.out)
    setTimeout(() => take.disconnect(), FADE.out * 1000 + 100)
  }

  return { analyser, master, createTake, dropTake }
}

export function createNoise(context: BaseAudioContext) {
  const length = context.sampleRate * 0.3
  const noise = context.createBuffer(1, length, context.sampleRate)
  const samples = noise.getChannelData(0)

  for (let index = 0; index < samples.length; index++) {
    samples[index] = Math.random() * 2 - 1
  }

  return noise
}
