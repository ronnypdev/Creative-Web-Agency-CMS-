import { getSiteLink } from '../../../lib/siteLinks'
import type { Home } from '../../../payload-types'
import studioLogo from '../../images/logo.png'

type NavProps = NonNullable<Home['navigation']>

export function Nav({ brand, links, signUp }: NavProps) {
  const brandLabel = brand?.trim()
  const primaryLinks = (links ?? []).flatMap((row) => {
    const link = getSiteLink(row)
    return link ? [{ ...link, key: row.id ?? link.url }] : []
  })
  const signUpLink = getSiteLink(signUp)

  if (!brandLabel && !primaryLinks.length && !signUpLink) return null

  return (
    <nav aria-label="Main navigation" className="home-nav">
      {brandLabel ? (
        <a className="home-nav-brand" href="/">
          {brandLabel === 'StudioX' ? (
            <img alt={brandLabel} height={24} src={studioLogo} width={83} />
          ) : (
            brandLabel
          )}
        </a>
      ) : null}
      {primaryLinks.length ? (
        <ul className="home-nav-links">
          {primaryLinks.map(({ key, label, url }) => (
            <li key={key}>
              <a href={url}>{label}</a>
            </li>
          ))}
        </ul>
      ) : null}
      {signUpLink ? (
        <a className="home-nav-signup text-link" href={signUpLink.url}>
          {signUpLink.label}
        </a>
      ) : null}
    </nav>
  )
}
