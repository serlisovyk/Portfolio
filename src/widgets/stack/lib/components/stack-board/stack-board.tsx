'use client'

import { useState } from 'react'
import { flushSync } from 'react-dom'
import { useTranslations } from 'next-intl'
import { Button, SegmentedControl } from '@/shared/ui'
import { cn } from '@/shared/utils'
import { STACK_GROUP_IDS, STACK_GROUPS, TECHNOLOGIES } from '../../constants'
import { usePile } from '../../hooks'
import type { StackFilter, Technology } from '../../types'
import StackActions from '../stack-actions'
import StackCard from '../stack-card'
import StackChip from '../stack-chip'
import styles from '../stack-card/stack-card.module.css'

export default function StackBoard() {
  const t = useTranslations('stack')

  const [filter, setFilter] = useState<StackFilter>('all')
  const [isExpanded, setIsExpanded] = useState(false)
  const [chosen, setChosen] = useState<Technology>()

  const chosenIndex = chosen ? TECHNOLOGIES.indexOf(chosen) : -1
  const { boxRef, listRef, anchorRef, shake, drop } = usePile(
    filter,
    isExpanded,
    chosenIndex,
  )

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

  function redrop() {
    flushSync(() => changeFilter('all'))
    drop()
  }

  return (
    <>
      <div className="page-container flex flex-wrap items-center justify-between gap-4">
        <SegmentedControl
          label={t('group')}
          options={options}
          value={filter}
          onChange={changeFilter}
          className="scrollbar-none max-md:flex-nowrap max-md:overflow-x-auto max-md:*:shrink-0"
        />

        <StackActions onShake={shake} onRedrop={redrop} />
      </div>

      <div
        ref={boxRef}
        className="physics:mt-0 physics:border-b-2 physics:border-outline physics:pt-28 physics:md:pt-48 physics:lg:pt-64 relative mt-16 lg:mt-24"
      >
        <div
          ref={listRef}
          className="page-container physics:w-full physics:gap-0 flex flex-wrap content-end items-center justify-center gap-2 lg:gap-3"
        >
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

        <div
          ref={anchorRef}
          aria-hidden
          className={cn(
            'physics:block pointer-events-none absolute hidden',
            chosen && styles.chosen,
          )}
        />
      </div>

      <div className="page-container">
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
      </div>

      <StackCard technology={chosen} onClose={() => setChosen(undefined)} />
    </>
  )
}
