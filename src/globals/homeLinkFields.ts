import type { Field } from 'payload'

import { getSiteLinkURL } from '../lib/siteLinks'

export function homeLinkFields(defaults?: { label: string; url: string }): Field[] {
  return [
    { name: 'label', type: 'text', defaultValue: defaults?.label },
    {
      name: 'url',
      label: 'URL',
      type: 'text',
      defaultValue: defaults?.url,
      validate: (value: string | null | undefined) =>
        !value?.trim() ||
        Boolean(getSiteLinkURL(value)) ||
        'Enter a site path, anchor, or a valid HTTP(S), mailto, or tel URL.',
    },
  ]
}
