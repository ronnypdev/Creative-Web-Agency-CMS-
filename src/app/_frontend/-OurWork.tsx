import { getSiteLink } from '../../lib/siteLinks'
import projectsImage from '../images/work-projects.png'
import envisionImage from '../images/work-envision.png'
import type { loadHome } from './-loadHome'

type OurWorkProps = Awaited<ReturnType<typeof loadHome>>['ourWork']

const defaultProjects = [
  { image: { src: projectsImage, alt: '', className: 'work-crop work-elevate' } },
  { image: { src: projectsImage, alt: '', className: 'work-crop work-urbanfit' } },
  { image: { src: projectsImage, alt: '', className: 'work-crop work-sphere' } },
  { image: { src: envisionImage, alt: '', className: 'work-crop work-envision' } },
]

export function OurWork({ title, blurb, cta, projects }: OurWorkProps) {
  const action = getSiteLink(cta)

  const items = projects.length ? projects : defaultProjects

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
        <ul className="home-work-grid" role="list">
          {items.map(({ image }, index) => (
            <li key={index}>
              <div className="home-work-art surface">
                <img {...image} loading="lazy" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
