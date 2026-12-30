import { getTranslations } from 'next-intl/server'
import { SectionHeading } from '@/shared/ui'
import StackBoard from './components/stack-board'

export default async function Stack() {
  const t = await getTranslations('stack')

  return (
    <section id="stack" className="section-spacing page-container">
      <SectionHeading description={t('description')}>{t('title')}</SectionHeading>

      <StackBoard />
    </section>
  )
}
