import { cleanup, render } from '@testing-library/react'
import { createElement } from 'react'
import { afterEach, describe, expect, it } from 'vitest'

import { OurWork } from '../../src/app/_frontend/-OurWork'
import { defaultOurWork } from '../../src/globals/homeDefaults'

describe('Our Work', () => {
  afterEach(cleanup)
  it('shows the reference projects in order when the list is empty', () => {
    const view = render(createElement(OurWork, { ...defaultOurWork, projects: [] }))
    expect(view.getAllByRole('figure').map((figure) => figure.textContent)).toEqual([
      'Elevate2024',
      'UrbanFit2022',
      'Sphere2021',
      'Envision2019',
    ])
  })

  it('replaces the defaults with editor content and hides an incomplete link', () => {
    const view = render(
      createElement(OurWork, {
        title: 'Portfolio',
        blurb: 'Client projects',
        cta: { label: 'See projects', url: '' },
        projects: [
          {
            image: { src: '/project.jpg', alt: 'A clay vase', width: 640, height: 420 },
            title: 'Ceramics',
            year: 2025,
          },
        ],
      }),
    )
    expect(view.getByRole('heading').textContent).toBe('Portfolio')
    expect(view.getByRole('figure').textContent).toBe('Ceramics2025')
    expect(view.getByAltText('A clay vase').getAttribute('src')).toBe('/project.jpg')
    expect(view.queryByRole('link')).toBeNull()
  })
})
