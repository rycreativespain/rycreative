import { INDEXING_ENABLED, OPEN_GRAPH_IMAGE, SITE_URL } from './config/site'

const escapeAttribute = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')

export function getSeoValues(route) {
  const canonical = `${SITE_URL}${route.path}`
  const robots = INDEXING_ENABLED ? 'index, follow' : 'noindex, nofollow'
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'RY Creative',
        url: SITE_URL,
        email: 'hola@rycreative.es',
        foundingDate: '[TODO: año de fundación]',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '[TODO: dirección]',
          addressLocality: '[TODO: ciudad]',
          addressCountry: '[TODO: país]',
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: route.title,
        description: route.description,
        inLanguage: 'es-ES',
      },
    ],
  }

  return { canonical, robots, structuredData }
}

export function renderSeoHead(route) {
  const { canonical, robots, structuredData } = getSeoValues(route)
  const title = escapeAttribute(route.title)
  const description = escapeAttribute(route.description)
  const image = escapeAttribute(OPEN_GRAPH_IMAGE)
  const schema = JSON.stringify(structuredData).replaceAll('<', '\\u003c')

  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<link rel="canonical" href="${escapeAttribute(canonical)}" />`,
    '<meta property="og:locale" content="es_ES" />',
    '<meta property="og:site_name" content="RY Creative" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:url" content="${escapeAttribute(canonical)}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:alt" content="RY Creative — desarrollo de software y branding" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json">${schema}</script>`,
  ]

  if (route.layout === 'legal') {
    tags.push('<link rel="stylesheet" href="/legal.css" data-legal-stylesheet />')
  }

  return tags.join('\n    ')
}

export function applySeoToDocument(route) {
  const { canonical, robots, structuredData } = getSeoValues(route)
  const values = {
    description: route.description,
    robots,
    'og:locale': 'es_ES',
    'og:site_name': 'RY Creative',
    'og:title': route.title,
    'og:description': route.description,
    'og:type': 'website',
    'og:url': canonical,
    'og:image': OPEN_GRAPH_IMAGE,
    'og:image:alt': 'RY Creative — desarrollo de software y branding',
    'twitter:card': 'summary_large_image',
    'twitter:title': route.title,
    'twitter:description': route.description,
    'twitter:image': OPEN_GRAPH_IMAGE,
  }

  document.title = route.title
  document.documentElement.lang = 'es-ES'

  for (const [name, content] of Object.entries(values)) {
    const attribute = name.startsWith('og:') ? 'property' : 'name'
    let element = document.head.querySelector(`meta[${attribute}="${name}"]`)
    if (!element) {
      element = document.createElement('meta')
      element.setAttribute(attribute, name)
      document.head.append(element)
    }
    element.content = content
  }

  let canonicalLink = document.head.querySelector('link[rel="canonical"]')
  if (!canonicalLink) {
    canonicalLink = document.createElement('link')
    canonicalLink.rel = 'canonical'
    document.head.append(canonicalLink)
  }
  canonicalLink.href = canonical

  let schemaScript = document.head.querySelector('script[type="application/ld+json"]')
  if (!schemaScript) {
    schemaScript = document.createElement('script')
    schemaScript.type = 'application/ld+json'
    document.head.append(schemaScript)
  }
  schemaScript.textContent = JSON.stringify(structuredData)

  let legalStylesheet = document.head.querySelector('link[data-legal-stylesheet]')
  if (route.layout === 'legal' && !legalStylesheet) {
    legalStylesheet = document.createElement('link')
    legalStylesheet.rel = 'stylesheet'
    legalStylesheet.href = '/legal.css'
    legalStylesheet.dataset.legalStylesheet = ''
    document.head.append(legalStylesheet)
  } else if (route.layout !== 'legal') {
    legalStylesheet?.remove()
  }
}
