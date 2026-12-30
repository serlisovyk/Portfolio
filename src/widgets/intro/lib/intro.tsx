import { getTranslations } from 'next-intl/server'
import { HiArrowDownTray, HiOutlineMapPin } from 'react-icons/hi2'
import Socials from '@/features/socials'
import { ButtonLink, HeadingTag } from '@/shared/ui'
import { RESUME_LINK } from '@/shared/constants'
import KyivClock from './components/kyiv-clock'
import Portrait from './components/portrait'
import { INTRO_ROLE } from './constants'

export default async function Intro() {
  const t = await getTranslations('intro')

  return (
    <section className="page-container lg:min-h-below-header low:py-6 grid grid-cols-1 content-center items-center gap-7 py-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)_auto] lg:gap-x-6 xl:gap-x-10 2xl:gap-x-14">
      <div>
        <p className="text-foreground-soft text-subtitle mb-3 lg:mb-4">
          {t('greeting')}
        </p>
        <HeadingTag as="h1" className="text-hero low:text-hero-low">
          {INTRO_ROLE}
        </HeadingTag>
        <p className="text-foreground-soft text-lead low:mt-4 low:mb-6 mt-7 mb-9 max-w-lg">
          {t('lead')}
        </p>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={RESUME_LINK}>
              <HiArrowDownTray size={20} aria-hidden />
              {t('resume')}
            </ButtonLink>
            <ButtonLink variant="outline" href="#experience">
              {t('experience')}
            </ButtonLink>
          </div>
          <p className="text-subtitle flex items-center gap-2.5 whitespace-nowrap">
            <HiOutlineMapPin size={26} className="text-accent" aria-hidden />
            <span>
              {t('location')}
              <KyivClock />
            </span>
          </p>
        </div>
      </div>

      <Socials className="gap-3 lg:order-last lg:flex-col" />

      <Portrait />
    </section>
  )
}
