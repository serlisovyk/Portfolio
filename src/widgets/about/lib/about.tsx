import { getTranslations } from 'next-intl/server'
import Mascot from '@/features/mascot'
import { MusicButton } from '@/features/music'
import Socials from '@/features/socials'
import { SectionHeading } from '@/shared/ui'
import CitySkyline from './components/city-skyline'

export default async function About() {
  const t = await getTranslations('about')

  return (
    <section id="about" className="section-spacing relative pb-0">
      <div className="page-container">
        <SectionHeading>{t('title')}</SectionHeading>

        <div className="text-subtitle max-w-xl space-y-6 text-pretty">
          <p>{t('story')}</p>
          <p>{t('interests')}</p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <MusicButton />
          <Socials />
        </div>
      </div>

      <CitySkyline />

      <Mascot className="-mt-4 ml-auto w-1/2 sm:w-1/3 md:absolute md:right-2 md:bottom-3 md:mt-0 md:w-1/4 lg:right-6 lg:w-27/100" />
    </section>
  )
}
