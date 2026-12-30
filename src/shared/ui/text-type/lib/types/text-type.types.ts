import type { ElementType, HTMLAttributes, ReactNode } from 'react'

export interface TextTypeSpeedRange {
  min: number
  max: number
}

export interface TextTypeProps extends HTMLAttributes<HTMLElement> {
  showCursor?: boolean
  hideCursorWhileTyping?: boolean
  cursorCharacter?: ReactNode
  cursorBlinkDuration?: number
  cursorClassName?: string
  text: string | string[]
  as?: ElementType
  typingSpeed?: number
  initialDelay?: number
  pauseDuration?: number
  deletingSpeed?: number
  loop?: boolean
  textColors?: string[]
  variableSpeed?: TextTypeSpeedRange
  onSentenceComplete?: (sentence: string, index: number) => void
  startOnVisible?: boolean
  reverseMode?: boolean
}
