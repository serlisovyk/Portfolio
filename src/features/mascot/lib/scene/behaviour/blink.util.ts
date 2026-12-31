const DURATION = 0.2

export function createBlink() {
  let wait = 2

  return function step(seconds: number) {
    wait -= seconds

    if (wait < -DURATION) wait = 3.5 + Math.random() * 4

    if (wait >= 0) return 0

    return Math.sin((-wait / DURATION) * Math.PI) ** 2
  }
}
