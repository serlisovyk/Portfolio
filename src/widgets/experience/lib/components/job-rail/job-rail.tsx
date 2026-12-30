import Image from 'next/image'
import { cn } from '@/shared/utils'
import type { JobRailProps } from '../../types'
import styles from './job-rail.module.css'

export default function JobRail({ mark }: JobRailProps) {
  return (
    <div className={cn(styles.rail, 'w-badge relative row-span-2 lg:row-auto')}>
      <div
        className={cn(
          styles.line,
          'absolute inset-y-0 left-1/2 w-3.75 -translate-x-1/2',
        )}
      />
      <div
        className={cn(
          styles.trail,
          'absolute inset-y-0 left-1/2 w-3.75 -translate-x-1/2',
        )}
      />

      <div
        className={cn(
          styles.badge,
          'motion-safe:top-pinned size-badge rounded-full p-0.75 motion-safe:sticky lg:p-1',
        )}
        aria-hidden
      >
        <div className="border-background grid size-full place-items-center rounded-full border-3 bg-white lg:border-6">
          <Image
            src={mark}
            alt=""
            width={100}
            height={100}
            className="h-auto w-2/3"
          />
        </div>
      </div>
    </div>
  )
}
