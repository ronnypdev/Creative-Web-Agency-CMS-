import type { loadHome } from './-loadHome'

type AboutIntroProps = Awaited<ReturnType<typeof loadHome>>['about']

export function AboutIntro({ title, blurb }: AboutIntroProps) {
  return (
    <section aria-labelledby="home-about-title" className="section surface">
      <div className="container home-about-intro">
        <h2 id="home-about-title">{title}</h2>
        <p className="text-muted">{blurb}</p>
      </div>
    </section>
  )
}
