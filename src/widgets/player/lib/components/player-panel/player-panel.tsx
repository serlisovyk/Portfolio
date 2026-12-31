import { cn } from '@/shared/utils'
import Controls from '../controls'
import SeekBar from '../seek-bar'
import SoundScreen from '../sound-screen'
import TrackList from '../track-list'
import { PANEL_ID } from '../../constants'
import type { PlayerPanelProps } from '../../types'

export default function PlayerPanel({ isOpen }: PlayerPanelProps) {
  return (
    <div
      id={PANEL_ID}
      inert={!isOpen}
      className={cn(
        'w-player-panel absolute top-0 bottom-17 left-0 flex flex-col overflow-y-auto px-4 pt-4 transition-[opacity,visibility] duration-200 lg:bottom-18.5 lg:px-5 lg:pt-5',
        isOpen && 'delay-150',
        !isOpen && 'invisible opacity-0',
      )}
    >
      <SoundScreen isOpen={isOpen} />
      <SeekBar />
      <Controls />
      <TrackList isOpen={isOpen} />
    </div>
  )
}
