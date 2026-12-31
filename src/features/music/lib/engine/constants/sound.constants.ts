export const STEPS_PER_BAR = 16

export const ARPEGGIO = [0, 2, 1, 3, 2, 1, 3, 2]

export const SWING = 0.18

export const SCHEDULE = {
  interval: 60,
  delay: 0.06,
  ahead: 0.25,
  hiddenAhead: 1.6,
} as const

export const FADE = {
  in: 0.4,
  out: 0.2,
} as const

export const ECHO = {
  time: 0.31,
  feedback: 0.28,
} as const

export const MASTER = {
  gain: 0.9,
  curve: 1.6,
} as const
