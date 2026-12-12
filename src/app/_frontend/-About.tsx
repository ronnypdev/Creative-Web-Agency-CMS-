import { getSiteLink } from '../../lib/siteLinks'
import successImage from '../images/successimage.png'
import type { loadHome } from './-loadHome'

type AboutProps = Awaited<ReturnType<typeof loadHome>>['about']

const defaultImage = { src: successImage, alt: '', width: 628, height: 412 }

export function About({ title, blurb, stats, image: mediaImage, cta }: AboutProps) {
  const image = mediaImage ?? defaultImage
  const action = getSiteLink(cta)

  return (
    <section aria-labelledby="home-about-title" className="section surface">
      <div className="container">
        <div className="home-about-intro">
          <h2 id="home-about-title">{title}</h2>
          <p className="text-muted">{blurb}</p>
        </div>
        <div className="home-about-details">
          <div className="home-about-summary">
            <ul className="home-about-stats" role="list">
              {stats.map(({ value, label, description }, index) => (
                <li key={index}>
                  <div className="home-about-stat-heading">
                    <span className="text-display">{value}</span>
                    <span className="text-small">({label})</span>
                  </div>
                  <p className="text-muted">{description}</p>
                </li>
              ))}
            </ul>
            {action ? (
              <a className="text-link" href={action.url}>
                {action.label}
              </a>
            ) : null}
          </div>
          <img
            alt={image.alt}
            className="home-about-image"
            height={image.height}
            loading="lazy"
            src={image.src}
            width={image.width}
          />
        </div>
      </div>
    </section>
  )
}
