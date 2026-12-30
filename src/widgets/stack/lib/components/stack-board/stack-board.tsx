'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Button, SegmentedControl } from '@/shared/ui'
import { cn } from '@/shared/utils'
import { STACK_GROUP_IDS, STACK_GROUPS, TECHNOLOGIES } from '../../constants'
import type { StackFilter, Technology } from '../../types'
import StackCard from '../stack-card'
import StackChip from '../stack-chip'

export default function StackBoard() {
  const t = useTranslations('stack')

  const [filter, setFilter] = useState<StackFilter>('all')
  const [isExpanded, setIsExpanded] = useState(false)
  const [chosen, setChosen] = useState<Technology>()

  const options = [
    { value: 'all' as const, label: t('all') },
    ...STACK_GROUP_IDS.map((id) => ({
      value: id,
      label: STACK_GROUPS[id].label ?? t('tools'),
      icon: (
        <span
          aria-hidden
          className={cn('size-3 rounded-full', STACK_GROUPS[id].color)}
        />
      ),
    })),
  ]

  function changeFilter(next: StackFilter) {
    setFilter(next)
    setChosen(undefined)
  }

  return (
    <>
      <SegmentedControl
        label={t('group')}
        options={options}
        value={filter}
        onChange={changeFilter}
        className="scrollbar-none max-md:flex-nowrap max-md:overflow-x-auto max-md:*:shrink-0"
      />

      <div className="mt-16 flex flex-wrap items-center justify-center gap-2 lg:mt-24 lg:gap-3">
        {TECHNOLOGIES.map((technology) => (
          <StackChip
            key={technology.name}
            technology={technology}
            filter={filter}
            isExpanded={isExpanded}
            isChosen={technology === chosen}
            onChoose={setChosen}
          />
        ))}
      </div>

      {filter === 'all' && (
        <div className="mt-6 flex justify-center md:hidden">
          <Button
            variant="outline"
            size="sm"
            aria-expanded={isExpanded}
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded
              ? t('show-less')
              : t('show-all', { count: TECHNOLOGIES.length })}
          </Button>
        </div>
      )}

      <p className="text-muted mt-10 text-center">{t('hint')}</p>

      <StackCard technology={chosen} onClose={() => setChosen(undefined)} />
    </>
  )
}
