import { useTranslations } from 'next-intl'
import { cn } from '@/shared/utils'
import { PLACE_NAMES, STACK_CARD_ID } from '../../constants'
import type { StackCardProps } from '../../types'
import styles from './stack-card.module.css'

export default function StackCard({ technology, onClose }: StackCardProps) {
  const t = useTranslations('stack')

  const places =
    technology?.usedIn.map((id) => PLACE_NAMES[id] ?? t('this-site')).join(', ') ||
    t('tried')

  return (
    <>
      <div
        id={STACK_CARD_ID}
        popover="auto"
        aria-hidden
        onToggle={(event) => {
          if (event.newState === 'closed') onClose()
        }}
        className={cn(
          styles.card,
          'bg-foreground text-background top-auto bottom-4 mx-auto max-w-72 rounded-2xl px-5 py-3 shadow-lg empty:hidden',
        )}
      >
        {technology && (
          <>
            <p className="text-xl font-semibold">{technology.name}</p>
            <p>{places}</p>
          </>
        )}
      </div>

      <p role="status" className="sr-only">
        {technology && `${technology.name}: ${places}`}
      </p>
    </>
  )
}
