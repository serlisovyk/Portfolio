import { cn } from '@/shared/utils'
import type { ProjectTabsProps } from '../../types'
import styles from './project-tabs.module.css'

export default function ProjectTabs({
  label,
  projects,
  activeId,
  className,
  onSelect,
  onKeyDown,
}: ProjectTabsProps) {
  return (
    <div
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cn(
        styles.tabs,
        'relative flex w-fit gap-6 lg:gap-12',
        'after:bg-brand after:ease-soft after:absolute after:bottom-0 after:h-0.75 after:transition-[left,right] after:duration-500',
        className,
      )}
    >
      {projects.map(({ id, name }) => (
        <button
          key={id}
          id={`project-tab-${id}`}
          type="button"
          role="tab"
          aria-selected={id === activeId}
          aria-controls={`project-panel-${id}`}
          tabIndex={id === activeId ? 0 : -1}
          onClick={() => onSelect(id)}
          className={cn(
            styles.tab,
            'aria-selected:after:bg-brand relative after:absolute after:inset-x-0 after:bottom-0 after:h-0.75 supports-[anchor-scope:--project-tab]:after:hidden',
            'text-muted hover:text-foreground aria-selected:text-foreground cursor-pointer pt-2 pb-5 text-xl font-semibold tracking-tight transition-colors duration-300 lg:text-3xl',
          )}
        >
          {name}
        </button>
      ))}
    </div>
  )
}
