import { getTranslations } from 'next-intl/server'
import Socials from '@/features/socials'
import { SectionHeading } from '@/shared/ui'
import CitySkyline from './components/city-skyline'

export default async function About() {
  const t = await getTranslations('about')

  return (
    <section id="about" className="section-spacing pb-0">
      <div className="page-container">
        <SectionHeading>{t('title')}</SectionHeading>

        <div className="text-subtitle max-w-xl space-y-6 text-pretty">
          <p>{t('story')}</p>
          <p>{t('interests')}</p>
        </div>

        <Socials className="mt-8" />
      </div>

      <CitySkyline />
    </section>
  )
}
