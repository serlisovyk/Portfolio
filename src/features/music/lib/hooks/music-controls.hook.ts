import { useEffect, useState } from 'react'
import { DEFAULT_VOLUME, RESTART_AFTER_SECONDS } from '../constants'
import type { Music } from '../types'
import { createPositionStore, getTrackIndex } from '../utils'
import { useEngine } from './engine.hook'

export function useMusicControls(): Music {
  const [isPlaying, setIsPlaying] = useState(false)
  const [trackIndex, setTrackIndex] = useState(0)
  const [volume, setVolume] = useState(DEFAULT_VOLUME)
  const [position] = useState(createPositionStore)
  const { engine, wake } = useEngine()

  useEffect(() => engine?.setTrack(trackIndex), [engine, trackIndex])
  useEffect(() => engine?.setVolume(volume), [engine, volume])
  useEffect(() => engine?.setPlaying(isPlaying), [engine, isPlaying])

  function play() {
    wake({ position, onTrackChange: setTrackIndex }, () => setIsPlaying(false))
    setIsPlaying(true)
  }

  function toggle() {
    if (isPlaying) setIsPlaying(false)
    else play()
  }

  function changeTrack(index: number) {
    position.set(0)
    setTrackIndex(getTrackIndex(index))
  }

  function selectTrack(index: number) {
    if (index === trackIndex) return toggle()

    changeTrack(index)
    play()
  }

  function seek(seconds: number) {
    position.set(seconds)
    engine?.restart()
  }

  function playPrevious() {
    if (position.get() > RESTART_AFTER_SECONDS) seek(0)
    else changeTrack(trackIndex - 1)
  }

  return {
    isPlaying,
    trackIndex,
    volume,
    position,
    toggle,
    selectTrack,
    playPrevious,
    playNext: () => changeTrack(trackIndex + 1),
    seek,
    setVolume,
    readLevels: (levels) => engine?.readLevels(levels),
  }
}
