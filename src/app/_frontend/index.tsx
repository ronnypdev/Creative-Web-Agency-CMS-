import { createFileRoute } from '@tanstack/react-router'

import { HeroContent } from './-header/HeroContent'
import { defaultHeroImages, HeroImages } from './-header/HeroImages'
import { Nav } from './-header/Nav'
import { loadHome } from './-header/loadHome'

export const Route = createFileRoute('/_frontend/')({
  component: HomePage,
  loader: () => loadHome(),
  head: ({ loaderData }) => ({
    meta: [{ title: loaderData?.hero.headline?.replace(/\s+/g, ' ').trim() || 'StudioX' }],
  }),
})

function HomePage() {
  const { hero, navigation } = Route.useLoaderData()

  return (
    <>
      <header className="container">
        <Nav {...navigation} />
      </header>
      <main className="container" data-test="payload-ui-barrel-sentinel">
        <HeroContent {...hero} />
        <HeroImages {...defaultHeroImages} />
      </main>
    </>
  )
}
