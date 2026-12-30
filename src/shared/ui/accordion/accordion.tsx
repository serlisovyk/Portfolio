import { FiPlus } from 'react-icons/fi'
import { cn } from '@/shared/utils'
import type { AccordionProps } from './types'
import styles from './accordion.module.css'

export default function Accordion({ name, items, isFirstOpen }: AccordionProps) {
  return (
    <div>
      {items.map(({ title, content }, index) => (
        <details
          key={title}
          name={name}
          open={isFirstOpen && index === 0}
          className={cn(styles.item, 'group border-outline border-t last:border-b')}
        >
          <summary className="hover:text-accent text-subtitle flex cursor-pointer items-center justify-between gap-5 py-5 leading-snug font-semibold tracking-tight transition-colors duration-300">
            {title}

            <span className="bg-surface-strong text-foreground group-open:bg-primary grid size-9.5 shrink-0 place-items-center rounded-full transition duration-300 group-open:rotate-45 group-open:text-white">
              <FiPlus size={18} aria-hidden />
            </span>
          </summary>

          <div className="text-foreground-soft max-w-4xl pb-7 lg:pr-15">
            {content}
          </div>
        </details>
      ))}
    </div>
  )
}
