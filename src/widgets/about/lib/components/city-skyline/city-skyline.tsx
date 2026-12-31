import { getTranslations } from 'next-intl/server'
import { CITY_SKYLINE } from '../../constants'
import CityStage from '../city-stage'

export default async function CitySkyline() {
  const t = await getTranslations('about')

  return (
    <CityStage>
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
          className="stroke-outline-strong group-data-drawing:animate-city-fade"
        />
        <path
          d={CITY_SKYLINE.floors}
          pathLength="1"
          strokeWidth="1.6"
          className="stroke-brand/55 group-data-drawing:animate-city-floors"
        />
        <g className="fill-accent group-data-drawing:animate-city-fade">
          {CITY_SKYLINE.windows.map(({ path, delay }) => (
            <path
              key={delay}
              d={path}
              style={{ animationDelay: delay }}
              className="group-data-lit:animate-city-twinkle"
            />
          ))}
        </g>
        <path
          d={CITY_SKYLINE.line}
          pathLength="1"
          strokeWidth="4"
          className="stroke-brand group-data-drawing:animate-city-line"
        />
      </svg>
    </CityStage>
  )
}
