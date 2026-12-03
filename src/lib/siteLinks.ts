export function getSiteLinkURL(value?: string | null) {
  const url = value?.trim()
  if (!url || /[\\\p{Cc}]/u.test(url)) return undefined

  if (url.startsWith('#') || (url.startsWith('/') && !url.startsWith('//'))) return url

  try {
    const { protocol } = new URL(url)
    if (['https:', 'http:', 'mailto:', 'tel:'].includes(protocol)) return url
  } catch {
    return undefined
  }
}

