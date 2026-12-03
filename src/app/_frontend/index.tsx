import { createFileRoute } from '@tanstack/react-router'

import { defaultHero } from '../../globals/homeDefaults'
import { HeroContent } from './-header/HeroContent'
import { Nav } from './-header/Nav'
import { loadHome } from './-header/loadHome'

export const Route = createFileRoute('/_frontend/')({
  component: HomePage,
  loader: () => loadHome(),
  head: () => ({
    meta: [{ title: defaultHero.headline.replace(/\s+/g, ' ') }],
  }),
})

function HomePage() {
  const { navigation } = Route.useLoaderData()

  return (
    <>
      <header className="container">
        <Nav {...navigation} />
      </header>
      <main className="container" data-test="payload-ui-barrel-sentinel">
        <HeroContent {...defaultHero} />
      </main>
    </>
  )
}
