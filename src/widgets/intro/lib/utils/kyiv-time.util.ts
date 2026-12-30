import { CLOCK_FORMAT_OPTIONS } from '../constants'

export function formatKyivTime(date: Date) {
  const timeFormat = new Intl.DateTimeFormat('en-GB', CLOCK_FORMAT_OPTIONS)

  return timeFormat.format(date)
}
