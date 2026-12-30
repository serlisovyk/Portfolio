import { useState } from 'react'

export function useSlides(count: number) {
  const [index, setIndex] = useState(0)

  function showPrevious() {
    setIndex((current) => (current - 1 + count) % count)
  }

  function showNext() {
    setIndex((current) => (current + 1) % count)
  }

  return { index, setIndex, showPrevious, showNext }
}
