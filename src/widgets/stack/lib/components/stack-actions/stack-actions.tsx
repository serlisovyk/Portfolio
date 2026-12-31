import { useTranslations } from 'next-intl'
import { Button } from '@/shared/ui'
import type { StackActionsProps } from '../../types'

export default function StackActions({ onShake, onRedrop }: StackActionsProps) {
  const t = useTranslations('stack')

  return (
    <div className="physics:flex hidden gap-2.5 max-md:w-full max-md:*:flex-auto max-md:*:px-4">
      <Button variant="outline" size="sm" onClick={onShake}>
        {t('shake')}
      </Button>
      <Button variant="outline" size="sm" onClick={onRedrop}>
        {t('redrop')}
      </Button>
    </div>
  )
}
