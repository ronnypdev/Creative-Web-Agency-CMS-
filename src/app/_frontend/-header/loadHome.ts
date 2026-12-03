import { createServerFn } from '@tanstack/react-start'

import { defaultHero, defaultNavigation } from '../../../globals/homeDefaults'

export const loadHome = createServerFn({ method: 'GET' }).handler(async () => {
  const [{ getPayload }, { default: config }] = await Promise.all([
    import('payload'),
    import('@payload-config'),
  ])
  const payload = await getPayload({ config })
  const home = await payload.findGlobal({
    slug: 'home',
    draft: false,
    depth: 0,
    overrideAccess: false,
    select: { navigation: true, hero: true },
  })

  const { hero } = home
  const hasHeroCopy = [hero?.headline, hero?.body, hero?.cta?.label, hero?.cta?.url].some(
    (value) => value != null,
  )

  return {
    navigation: home.navigation ?? defaultNavigation,
    hero: hero && hasHeroCopy ? hero : defaultHero,
  }
})
