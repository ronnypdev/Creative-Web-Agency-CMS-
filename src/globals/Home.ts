import type { GlobalConfig } from 'payload'

import {
  defaultAbout,
  defaultAboutStats,
  defaultHero,
  defaultNavigation,
  defaultOurWork,
} from './homeDefaults'
import { homeLinkFields } from './homeLinkFields'

export const Home: GlobalConfig = {
  slug: 'home',
  label: 'Home',
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
    readVersions: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
  },
  versions: { drafts: true },
  fields: [
    {
      name: 'navigation',
      type: 'group',
      fields: [
        { name: 'brand', type: 'text', defaultValue: defaultNavigation.brand },
        {
          name: 'links',
          type: 'array',
          defaultValue: defaultNavigation.links,
          fields: homeLinkFields(),
        },
        {
          name: 'signUp',
          label: 'Sign up',
          type: 'group',
          fields: homeLinkFields(defaultNavigation.signUp),
        },
      ],
    },
    {
      name: 'hero',
      type: 'group',
      fields: [
        { name: 'headline', type: 'textarea', defaultValue: defaultHero.headline },
        { name: 'body', type: 'textarea', defaultValue: defaultHero.body },
        {
          name: 'cta',
          label: 'Call to action',
          type: 'group',
          fields: homeLinkFields(defaultHero.cta),
        },
      ],
    },
    {
      name: 'heroImages',
      label: 'Hero images',
      type: 'group',
      fields: [
        {
          name: 'leftImage',
          label: 'Left image',
          type: 'upload',
          relationTo: 'media',
          filterOptions: { mimeType: { like: 'image/' } },
        },
        {
          name: 'rightImage',
          label: 'Right image',
          type: 'upload',
          relationTo: 'media',
          filterOptions: { mimeType: { like: 'image/' } },
        },
      ],
    },
    {
      name: 'socialProof',
      label: 'Social proof',
      type: 'group',
      fields: [
        {
          name: 'caption',
          type: 'text',
          admin: { placeholder: 'Join 40+ companies already growing' },
        },
        {
          name: 'partners',
          type: 'array',
          labels: { singular: 'Partner company', plural: 'Partner companies' },
          admin: {
            description: 'Publish Home to update the logos. An empty list hides this section.',
          },
          fields: [
            { name: 'companyName', label: 'Company name', type: 'text', required: true },
            {
              name: 'logo',
              type: 'upload',
              relationTo: 'media',
              required: true,
              filterOptions: { mimeType: { like: 'image/' } },
            },
          ],
        },
      ],
    },
    {
      name: 'about',
      label: 'Who are we',
      type: 'group',
      fields: [
        { name: 'title', type: 'text', defaultValue: defaultAbout.title },
        { name: 'blurb', type: 'textarea', defaultValue: defaultAbout.blurb },
        {
          name: 'stats',
          label: 'Statistics',
          type: 'array',
          defaultValue: defaultAboutStats,
          admin: {
            description: 'The homepage shows the default statistics when this list is empty.',
          },
          fields: [
            { name: 'value', type: 'text', required: true },
            { name: 'label', type: 'text', required: true },
            { name: 'description', type: 'text', required: true },
          ],
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          filterOptions: { mimeType: { like: 'image/' } },
          admin: {
            description: 'The homepage uses the default artwork when no image is selected.',
          },
        },
        {
          name: 'cta',
          label: 'More About Us link',
          type: 'group',
          admin: { description: 'Add a destination to show the link on the homepage.' },
          fields: homeLinkFields({ label: 'More About Us', url: '' }),
        },
      ],
    },
    {
      name: 'ourWork',
      label: 'Our Work',
      type: 'group',
      fields: [
        { name: 'title', type: 'text', defaultValue: defaultOurWork.title },
        { name: 'blurb', type: 'textarea', defaultValue: defaultOurWork.blurb },
        {
          name: 'cta',
          label: 'See more Works link',
          type: 'group',
          fields: homeLinkFields(defaultOurWork.cta),
        },
        {
          name: 'projects',
          type: 'array',
          admin: { description: 'Leave this list empty to show the four default projects.' },
          fields: [
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              required: true,
              filterOptions: { mimeType: { like: 'image/' } },
            },
            { name: 'title', type: 'text', required: true },
            {
              name: 'year',
              type: 'number',
              required: true,
              min: 1000,
              max: 9999,
              validate: (value: number | null | undefined) =>
                (Number.isInteger(value) && value != null && value >= 1000 && value <= 9999) ||
                'Enter a four-digit year.',
            },
          ],
        },
      ],
    },
  ],
}
