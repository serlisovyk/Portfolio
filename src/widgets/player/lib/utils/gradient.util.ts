import type { Track } from '@/features/music'

export function getRecordGradient({ from, to }: Track['colors']) {
  return `conic-gradient(${from}, ${to}, ${from})`
}

export function getScreenGradient({ from, to }: Track['colors']) {
  return `linear-gradient(120deg, ${from}, ${to})`
}
