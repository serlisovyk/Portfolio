import { setRequestLocale } from 'next-intl/server'
import Header from '@/widgets/header'
import Intro from '@/widgets/intro'
import Stack from '@/widgets/stack'
import Experience from '@/widgets/experience'
import Projects from '@/widgets/projects'
import About from '@/widgets/about'
import Contacts from '@/widgets/contacts'
import Footer from '@/widgets/footer'
import Player from '@/widgets/player'
import { MusicProvider } from '@/features/music'
import { getCurrentLocale } from '@/shared/i18n'
import { LocalePageProps } from '@/shared/types'

export default async function Home({ params }: LocalePageProps) {
  const currentLocale = await getCurrentLocale(params)

  setRequestLocale(currentLocale)

  return (
    <MusicProvider>
      <div id="top" className="min-h-full overflow-x-clip">
        <Header />
        <main>
          <Intro />
          <Experience />
          <Projects />
          <Stack />
          <About />
          <Contacts />
        </main>
        <Footer />
        <Player />
      </div>
    </MusicProvider>
  )
}
