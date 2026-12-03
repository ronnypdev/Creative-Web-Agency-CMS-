import particleStudy from '../../images/hero-particle-study.jpg'
import wireframeBrain from '../../images/hero-wireframe-brain.jpg'

export type HeroImage = {
  src: string
  alt: string
  width?: number
  height?: number
}

export const defaultHeroImages = {
  left: {
    src: particleStudy,
    alt: 'Orange and black particles suspended inside a wireframe cube',
    width: 1260,
    height: 1260,
  },
  right: {
    src: wireframeBrain,
    alt: 'Purple wireframe brain surrounded by translucent shapes',
    width: 2240,
    height: 1260,
  },
} satisfies { left: HeroImage; right: HeroImage }

export function HeroImages({ left, right }: { left: HeroImage; right: HeroImage }) {
  return (
    <div className="home-gallery">
      <img alt={left.alt} height={left.height} src={left.src} width={left.width} />
      <img alt={right.alt} height={right.height} src={right.src} width={right.width} />
    </div>
  )
}
