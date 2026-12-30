import Image from 'next/image'
import { getTranslations } from 'next-intl/server'

export default async function Portrait() {
  const t = await getTranslations('intro')

  return (
    <div className="lg:w-portrait relative mx-auto grid aspect-square w-full max-w-140 place-items-center lg:max-w-none">
      <Image
        src="/profile.jpg"
        alt={t('photo-alt')}
        width={680}
        height={680}
        sizes="(min-width: 64rem) min(38.5rem, 40vw), min(31rem, 80vw)"
        className="size-7/8 rounded-full object-cover"
        loading="eager"
        fetchPriority="high"
      />
      <svg
        viewBox="0 0 600 600"
        aria-hidden
        strokeLinecap="round"
        className="stroke-brand absolute inset-0 fill-none"
      >
        <path
          className="animate-draw"
          strokeWidth="7"
          strokeDasharray="1.02 2"
          pathLength="1"
          d="M581.39 229.84A290 290 0 1 0 581.39 370.16"
        />
        <path
          className="animate-blink"
          strokeWidth="8"
          d="M588.08 266.67A290 290 0 0 1 588.08 333.33"
        />
      </svg>
    </div>
  )
}
