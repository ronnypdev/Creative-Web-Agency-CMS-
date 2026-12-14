import { createFileRoute } from '@tanstack/react-router'

import { About } from './-About'
import { HeroContent } from './-header/HeroContent'
import { defaultHeroImages, HeroImages } from './-header/HeroImages'
import { Nav } from './-header/Nav'
import { loadHome } from './-loadHome'
import { OurWork } from './-OurWork'
import { SocialProof } from './-SocialProof'

export const Route = createFileRoute('/_frontend/')({
  component: HomePage,
  loader: () => loadHome(),
  head: ({ loaderData }) => ({
    meta: [{ title: loaderData?.hero.headline?.replace(/\s+/g, ' ').trim() || 'StudioX' }],
  }),
})

function HomePage() {
  const { about, hero, heroImages, navigation, ourWork, socialProof } = Route.useLoaderData()

  return (
    <>
      <header className="container">
        <Nav {...navigation} />
      </header>
      <main data-test="payload-ui-barrel-sentinel">
        <div className="container">
          <HeroContent {...hero} />
          <HeroImages
            left={heroImages.left ?? defaultHeroImages.left}
            right={heroImages.right ?? defaultHeroImages.right}
          />
          <SocialProof {...socialProof} />
        </div>
        <About {...about} />
        <OurWork {...ourWork} />
      </main>
    </>
  )
}
