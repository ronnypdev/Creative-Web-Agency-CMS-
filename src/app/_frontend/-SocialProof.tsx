import type { loadHome } from './-loadHome'

type SocialProofProps = Awaited<ReturnType<typeof loadHome>>['socialProof']

export function SocialProof({ caption, logos }: SocialProofProps) {
  if (logos.length === 0) return null

  return (
    <section aria-label="Partner companies" className="home-social-proof">
      {caption && <p className="text-muted">{caption}</p>}
      <ul className="home-social-proof-logos" role="list">
        {logos.map(({ alt, height, id, src, width }, index) => (
          <li key={id ?? index}>
            <img alt={alt} height={height} loading="lazy" src={src} width={width} />
          </li>
        ))}
      </ul>
    </section>
  )
}
