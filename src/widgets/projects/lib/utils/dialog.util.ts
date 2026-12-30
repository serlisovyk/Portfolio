import type { KeyboardEvent, MouseEvent } from 'react'

export function closeByBackdrop(event: MouseEvent<HTMLDialogElement>) {
  if (event.target === event.currentTarget) event.currentTarget.close()
}

export function turnByKey(
  event: KeyboardEvent<HTMLDialogElement>,
  showPrevious: () => void,
  showNext: () => void,
) {
  if (event.key === 'ArrowLeft') showPrevious()
  if (event.key === 'ArrowRight') showNext()
}
