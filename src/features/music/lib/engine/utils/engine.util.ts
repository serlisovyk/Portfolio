import { TRACKS } from '../../constants'
import { getDuration, getTrackIndex } from '../../utils'
import { MASTER, SCHEDULE, SCORES } from '../constants'
import type { Engine, EngineOptions } from '../types'
import { createGraph, createNoise } from './graph.util'
import { getStepDuration, playStep } from './step.util'

export function createEngine(
  context: AudioContext,
  { position, onTrackChange }: EngineOptions,
): Engine {
  const { analyser, master, createTake, dropTake } = createGraph(context)
  const noise = createNoise(context)

  let trackIndex = 0
  let take: GainNode | null = null
  let timer: number | undefined
  let isStale = true
  let stepIndex = 0
  let stepTime = 0
  let pumpedAt = 0

  function startTake() {
    if (take) dropTake(take)

    take = createTake()
    stepIndex = Math.floor(position.get() / getStepDuration(TRACKS[trackIndex].bpm))
    stepTime = context.currentTime + SCHEDULE.delay
    pumpedAt = context.currentTime
    isStale = false
  }

  function restart() {
    if (timer === undefined) isStale = true
    else startTake()
  }

  function setTrack(index: number) {
    if (index === trackIndex) return

    trackIndex = index
    restart()
  }

  function schedule() {
    if (!take) return

    const { id, bpm } = TRACKS[trackIndex]
    const synth = { context, output: take, noise }
    const ahead = document.hidden ? SCHEDULE.hiddenAhead : SCHEDULE.ahead

    while (stepTime < context.currentTime + ahead) {
      playStep(synth, { score: SCORES[id], bpm, index: stepIndex, time: stepTime })
      stepIndex += 1
      stepTime += getStepDuration(bpm)
    }
  }

  function pump() {
    position.set(position.get() + context.currentTime - pumpedAt)
    pumpedAt = context.currentTime

    if (position.get() >= getDuration(TRACKS[trackIndex].bpm)) {
      position.set(0)
      setTrack(getTrackIndex(trackIndex + 1))
      onTrackChange(trackIndex)
    }

    schedule()
  }

  function pumpOnHide() {
    if (timer !== undefined) pump()
  }

  function halt() {
    window.clearInterval(timer)
    timer = undefined
  }

  function setPlaying(isPlaying: boolean) {
    halt()

    if (!isPlaying) {
      context.suspend()

      return
    }

    context.resume()

    if (isStale) startTake()

    timer = window.setInterval(pump, SCHEDULE.interval)
    pump()
  }

  document.addEventListener('visibilitychange', pumpOnHide)

  return {
    setPlaying,
    setTrack,
    restart,
    setVolume: (volume) => {
      master.gain.value = (volume / 100) ** MASTER.curve * MASTER.gain
    },
    readLevels: (levels) => analyser.getByteFrequencyData(levels),
    stop: () => {
      halt()
      document.removeEventListener('visibilitychange', pumpOnHide)
    },
  }
}
