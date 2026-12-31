import type { ComponentProps, RefObject } from 'react'
import type { Track } from '@/features/music'

export type IconButtonProps = ComponentProps<'button'>

export interface PlayButtonProps {
  className?: string
}

export interface PlayerBarProps {
  isOpen: boolean
  isExpanded: boolean
  isWide: boolean
  toggleRef: RefObject<HTMLButtonElement | null>
  onToggle: () => void
}

export interface PlayerPanelProps {
  isOpen: boolean
}

export interface SoundScreenProps {
  isOpen: boolean
}

export interface TrackListProps {
  isOpen: boolean
}

export interface TrackItemProps {
  track: Track
  isCurrent: boolean
  isSpinning: boolean
  onSelect: () => void
}

export interface RecordProps {
  colors: Track['colors']
  isSpinning: boolean
}

export interface EqualizerProps {
  className?: string
}
