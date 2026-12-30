import { cn } from '@/shared/utils'
import { STACK_CARD_ID, STACK_GROUPS } from '../../constants'
import type { StackChipProps } from '../../types'
import { isInPhonePreview } from '../../utils'
import styles from '../stack-card/stack-card.module.css'

export default function StackChip({
  technology,
  filter,
  isExpanded,
  isChosen,
  onChoose,
}: StackChipProps) {
  const { name, group, isMain } = technology

  const isOtherGroup = filter !== 'all' && filter !== group

  const isFolded = filter === 'all' && !isExpanded && !isInPhonePreview(technology)

  return (
    <button
      type="button"
      popoverTarget={STACK_CARD_ID}
      popoverTargetAction="show"
      onClick={() => onChoose(technology)}
      className={cn(
        'ring-accent ring-offset-background min-h-11 cursor-pointer rounded-full px-4 font-semibold whitespace-nowrap ring-offset-2 transition-shadow duration-300 hover:ring-3 lg:px-5 lg:text-xl',
        STACK_GROUPS[group].color,
        isMain && 'min-h-14 px-6 text-2xl lg:px-8 lg:text-3xl',
        isChosen && [styles.chosen, 'ring-3'],
        isFolded && 'max-md:hidden',
        isOtherGroup && 'hidden',
      )}
    >
      {name}
    </button>
  )
}
