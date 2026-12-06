import { getSiteLink } from '../../../lib/siteLinks'

type HeroContentProps = {
  headline?: string | null
  body?: string | null
  cta?: { label?: string | null; url?: string | null } | null
}

export function HeroContent({ headline, body, cta }: HeroContentProps) {
  const title = headline?.trim()
  const description = body?.trim()
  const action = getSiteLink(cta)

  if (!title && !description && !action) return null

  return (
    <div className="home-intro">
      {title ? <h1>{title}</h1> : null}
      {description || action ? (
        <div className="home-intro-copy">
          {description ? <p className="text-muted">{description}</p> : null}
          {action ? (
            <a className="text-link" href={action.url}>
              {action.label}
            </a>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
