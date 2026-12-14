import { getSiteLink } from '../../lib/siteLinks'
import type { loadHome } from './-loadHome'

type OurWorkProps = Awaited<ReturnType<typeof loadHome>>['ourWork']

export function OurWork({ title, blurb, cta }: OurWorkProps) {
  const action = getSiteLink(cta)

  return (
    <section aria-labelledby="home-work-title" className="section">
      <div className="container">
        <div className="home-work-intro">
          <h2 id="home-work-title">{title}</h2>
          <div>
            <p className="text-muted">{blurb}</p>
            {action ? (
              <a className="text-link" href={action.url}>
                {action.label}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
