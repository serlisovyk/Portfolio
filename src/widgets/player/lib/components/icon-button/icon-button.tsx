import { cn } from '@/shared/utils'
import type { IconButtonProps } from '../../types'

export default function IconButton({ className, ...buttonProps }: IconButtonProps) {
  return (
    <button
      type="button"
      {...buttonProps}
      className={cn(
        'hover:bg-surface-strong grid size-10.5 shrink-0 cursor-pointer place-items-center rounded-full transition-colors duration-300',
        className,
      )}
    />
  )
}
