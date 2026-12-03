import studioLogo from '../../images/logo.png'

export type NavLink = {
  label: string
  url: string
}

export type NavProps = {
  brand: string
  links: NavLink[]
  signUp: NavLink
}

export function Nav({ brand, links, signUp }: NavProps) {
  return (
    <nav aria-label="Main navigation" className="home-nav">
      <a className="home-nav-brand" href="/">
        {brand === 'StudioX' ? <img alt={brand} height={24} src={studioLogo} width={83} /> : brand}
      </a>
      <ul className="home-nav-links">
        {links.map(({ label, url }) => (
          <li key={url}>
            <a href={url}>{label}</a>
          </li>
        ))}
      </ul>
      <a className="home-nav-signup text-link" href={signUp.url}>
        {signUp.label}
      </a>
    </nav>
  )
}
