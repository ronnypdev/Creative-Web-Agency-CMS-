import { createServerFn } from '@tanstack/react-start'

import { defaultNavigation } from '../../../globals/homeDefaults'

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
    select: { navigation: true },
  })

  return { navigation: home.navigation ?? defaultNavigation }
})
