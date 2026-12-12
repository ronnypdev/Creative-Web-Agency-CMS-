import type { loadHome } from './-loadHome'

type AboutProps = Awaited<ReturnType<typeof loadHome>>['about']

export function About({ title, blurb, stats }: AboutProps) {
  return (
    <section aria-labelledby="home-about-title" className="section surface">
      <div className="container">
        <div className="home-about-intro">
          <h2 id="home-about-title">{title}</h2>
          <p className="text-muted">{blurb}</p>
        </div>
        <div className="home-about-details">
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
        </div>
      </div>
    </section>
  )
}
