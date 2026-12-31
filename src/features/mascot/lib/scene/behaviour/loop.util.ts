const LONGEST_FRAME = 0.05

export function runWhileVisible(
  canvas: HTMLCanvasElement,
  draw: (seconds: number) => void,
) {
  let isOnScreen = false
  let request: number | undefined
  let last = 0

  function frame(now: number) {
    draw(Math.min(LONGEST_FRAME, Math.max(0, now - last) / 1000))
    last = now
    request = requestAnimationFrame(frame)
  }

  function update() {
    const isVisible = isOnScreen && !document.hidden

    if (isVisible && request === undefined) {
      last = performance.now()
      request = requestAnimationFrame(frame)
    }

    if (!isVisible && request !== undefined) {
      cancelAnimationFrame(request)
      request = undefined
    }
  }

  const observer = new IntersectionObserver(([entry]) => {
    isOnScreen = entry.isIntersecting
    update()
  })

  observer.observe(canvas)
  document.addEventListener('visibilitychange', update)

  return () => {
    observer.disconnect()
    document.removeEventListener('visibilitychange', update)
    isOnScreen = false
    update()
  }
}
