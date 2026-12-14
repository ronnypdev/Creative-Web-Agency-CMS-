import { getSiteLink } from '../../lib/siteLinks'
import projectsImage from '../images/work-projects.png'
import envisionImage from '../images/work-envision.png'
import type { loadHome } from './-loadHome'

type OurWorkProps = Awaited<ReturnType<typeof loadHome>>['ourWork']

const defaultProjects = [
  {
    title: 'Elevate',
    year: 2024,
    image: { src: projectsImage, alt: '', className: 'work-crop work-elevate' },
  },
  {
    title: 'UrbanFit',
    year: 2022,
    image: { src: projectsImage, alt: '', className: 'work-crop work-urbanfit' },
  },
  {
    title: 'Sphere',
    year: 2021,
    image: { src: projectsImage, alt: '', className: 'work-crop work-sphere' },
  },
  {
    title: 'Envision',
    year: 2019,
    image: { src: envisionImage, alt: '', className: 'work-crop work-envision' },
  },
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
          {items.map(({ image, title, year }, index) => (
            <li key={index}>
              <figure>
                <div className="home-work-art surface">
                  <img {...image} loading="lazy" />
                </div>
                <figcaption>
                  <span>{title}</span>
                  <time dateTime={String(year)}>{year}</time>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
