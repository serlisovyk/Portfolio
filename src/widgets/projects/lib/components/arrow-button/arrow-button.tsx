import { useTranslations } from 'next-intl'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { cn } from '@/shared/utils'
import type { ArrowButtonProps } from '../../types'

export default function ArrowButton({
  direction,
  className,
  onClick,
}: ArrowButtonProps) {
  const t = useTranslations('projects')

  return (
    <button
      type="button"
      aria-label={t(direction)}
      onClick={onClick}
      className={cn(
        'hover:bg-primary grid size-11 cursor-pointer place-items-center rounded-full bg-black/75 text-white transition-colors duration-300',
        className,
      )}
    >
      {direction === 'previous' && <FiChevronLeft size={20} aria-hidden />}
      {direction === 'next' && <FiChevronRight size={20} aria-hidden />}
    </button>
  )
}
