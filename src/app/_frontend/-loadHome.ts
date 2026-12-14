import { createServerFn } from '@tanstack/react-start'

import {
  defaultAbout,
  defaultAboutStats,
  defaultHero,
  defaultNavigation,
  defaultOurWork,
} from '../../globals/homeDefaults'
import type { Media } from '../../payload-types'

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
    select: {
      navigation: true,
      hero: true,
      heroImages: true,
      socialProof: true,
      about: true,
      ourWork: true,
    },
  })

  const { about, hero, ourWork, socialProof } = home
  const stats = (about?.stats ?? []).flatMap((stat) => {
    const value = stat.value?.trim()
    const label = stat.label?.trim()
    const description = stat.description?.trim()
    return value && label && description ? [{ value, label, description }] : []
  })
  const hasHeroCopy = [hero?.headline, hero?.body, hero?.cta?.label, hero?.cta?.url].some(
    (value) => value != null,
  )

  return {
    navigation: home.navigation ?? defaultNavigation,
    hero: hero && hasHeroCopy ? hero : defaultHero,
    heroImages: {
      left: getMediaImage(home.heroImages?.leftImage),
      right: getMediaImage(home.heroImages?.rightImage),
    },
    socialProof: {
      caption: socialProof?.caption?.trim(),
      logos: (socialProof?.partners ?? []).flatMap(({ id, companyName, logo }) => {
        const image = getMediaImage(logo)
        const name = companyName?.trim()

        return image && name ? [{ ...image, id, alt: name }] : []
      }),
    },
    ourWork: {
      title: ourWork?.title?.trim() || defaultOurWork.title,
      blurb: ourWork?.blurb?.trim() || defaultOurWork.blurb,
      projects: (ourWork?.projects ?? []).flatMap((project) => {
        const image = getMediaImage(project.image)
        const title = project.title?.trim()
        const year = project.year
        return image && title && Number.isInteger(year) ? [{ image, title, year }] : []
      }),
      cta: ourWork?.cta ?? defaultOurWork.cta,
    },
    about: {
      title: about?.title?.trim() || defaultAbout.title,
      blurb: about?.blurb?.trim() || defaultAbout.blurb,
      stats: stats.length ? stats : defaultAboutStats,
      image: getMediaImage(about?.image),
      cta: about?.cta,
    },
  }
})

function getMediaImage(media: number | Media | null | undefined) {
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
