import { getTranslations } from 'next-intl/server'
import { CITY_SKYLINE } from '../../constants'

export default async function CitySkyline() {
  const t = await getTranslations('about')

  return (
    <svg
      viewBox={CITY_SKYLINE.viewBox}
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label={t('skyline-label')}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-6 block min-h-46 w-full"
    >
      <path
        d={CITY_SKYLINE.ripples}
        pathLength="1"
        strokeWidth="2.5"
        className="stroke-outline-strong"
      />
      <path
        d={CITY_SKYLINE.floors}
        pathLength="1"
        strokeWidth="1.6"
        className="stroke-brand/55"
      />
      <path d={CITY_SKYLINE.windows} className="fill-accent" />
      <path
        d={CITY_SKYLINE.line}
        pathLength="1"
        strokeWidth="4"
        className="stroke-brand"
      />
    </svg>
  )
}
