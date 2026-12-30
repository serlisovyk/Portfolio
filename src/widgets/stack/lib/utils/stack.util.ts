import { PHONE_PREVIEW_COUNT, TECHNOLOGIES } from '../constants'
import type { Technology } from '../types'

export function isInPhonePreview(technology: Technology) {
  const group = TECHNOLOGIES.filter((item) => item.group === technology.group)

  return group.indexOf(technology) < PHONE_PREVIEW_COUNT
}
