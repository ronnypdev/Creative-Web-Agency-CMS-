import { createServerFn } from '@tanstack/react-start'

import { defaultHero, defaultNavigation } from '../../../globals/homeDefaults'
import type { Media } from '../../../payload-types'
import type { HeroImage } from './HeroImages'

export const loadHome = createServerFn({ method: 'GET' }).handler(async () => {
  const [{ getPayload }, { default: config }] = await Promise.all([
    import('payload'),
    import('@payload-config'),
  ])
  const payload = await getPayload({ config })
  const home = await payload.findGlobal({
    slug: 'home',
    draft: false,
    depth: 1,
    overrideAccess: false,
    select: { navigation: true, hero: true, heroImages: true },
  })

  const { hero } = home
  const hasHeroCopy = [hero?.headline, hero?.body, hero?.cta?.label, hero?.cta?.url].some(
    (value) => value != null,
  )

  return {
    navigation: home.navigation ?? defaultNavigation,
    hero: hero && hasHeroCopy ? hero : defaultHero,
    heroImages: {
      left: getHeroImage(home.heroImages?.leftImage),
      right: getHeroImage(home.heroImages?.rightImage),
    },
  }
})

function getHeroImage(media: number | Media | null | undefined): HeroImage | null {
  if (!media || typeof media === 'number' || !media.url || !media.mimeType?.startsWith('image/')) {
    return null
  }

  return {
    src: media.url,
    alt: media.alt,
    width: media.width ?? undefined,
    height: media.height ?? undefined,
  }
}
