import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '@/shared/utils'

export function useRecording() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const isWantedRef = useRef(false)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current

    if (!video) return

    isWantedRef.current = !prefersReducedMotion()

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause()
      else if (isWantedRef.current) video.play().catch(() => {})
    })

    observer.observe(video)

    return () => observer.disconnect()
  }, [])

  function toggle() {
    const video = videoRef.current

    if (!video) return

    isWantedRef.current = video.paused

    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return { videoRef, isPlaying, setIsPlaying, toggle }
}
