import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { cn } from '@/shared/utils'
import MascotStage from './components/mascot-stage'
import { MASCOT_PICTURE } from './constants'
import type { MascotProps } from './types'

export default async function Mascot({ className }: MascotProps) {
  const t = await getTranslations('mascot')

  return (
    <div className={cn('relative aspect-9/11 select-none', className)}>
      <MascotStage>
        <Image
          {...MASCOT_PICTURE}
          alt={t('label')}
          draggable={false}
          className="size-full"
        />
      </MascotStage>
    </div>
  )
}
