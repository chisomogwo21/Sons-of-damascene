import { Helmet } from 'react-helmet-async'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'

interface SEOProps {
  title: string
  description: string
  /** Canonical path e.g. "/products/bed" — resolved to absolute URL automatically */
  canonical?: string
  /** Open Graph image URL */
  ogImage?: string
  /** JSON-LD schema object(s) to inject as structured data */
  schema?: object | object[]
}

declare const __SITE_URL__: string

const SITE_URL = (
  typeof __SITE_URL__ !== 'undefined'
    ? __SITE_URL__
    : 'https://chisomogwo21.github.io/Sons-of-damascene'
).replace(/\/+$/, '')

/** LocalBusiness schema — emitted on every page */
const LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#business`,
  name: 'Sons of Damascene',
  description:
    'Custom handcrafted wooden furniture made to order in Kigali, Rwanda. Beds, tables, benches and bespoke pieces.',
  url: SITE_URL,
  logo: `${SITE_URL}/images/brand/logo-emblem.png`,
  image: `${SITE_URL}/og-image.png`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kigali',
    addressCountry: 'RW',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    availableLanguage: ['English', 'French', 'Kinyarwanda'],
  },
  sameAs: [],
  priceRange: '$$',
}

function toAbsoluteUrl(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) return path
  return `${SITE_URL}/${path.replace(/^\/+/, '')}`
}

/**
 * Per-page SEO: title, meta description, canonical, Open Graph, Twitter,
 * hreflang, LocalBusiness JSON-LD + optional per-page schema.
 * Requires react-helmet-async at app root.
 */
export default function SEO({ title, description, canonical, ogImage, schema }: SEOProps) {
  const { i18n } = useTranslation()
  const location = useLocation()
  const lang = i18n.language.slice(0, 2)

  // Resolve canonical: use explicit prop, fall back to current path
  const canonicalUrl = toAbsoluteUrl(canonical ?? location.pathname)
  const resolvedOgImage = ogImage ? toAbsoluteUrl(ogImage) : `${SITE_URL}/og-image.png`

  // Build JSON-LD array: always include LocalBusiness; append page-specific schema
  const schemas: object[] = [LOCAL_BUSINESS_SCHEMA]
  if (schema) {
    if (Array.isArray(schema)) schemas.push(...schema)
    else schemas.push(schema)
  }

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Sons of Damascene" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={resolvedOgImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={resolvedOgImage} />

      {/* hreflang — same URL for all languages (language stored in i18n, not URL) */}
      <link rel="alternate" hrefLang="en" href={canonicalUrl} />
      <link rel="alternate" hrefLang="rw" href={canonicalUrl} />
      <link rel="alternate" hrefLang="fr" href={canonicalUrl} />
      <link rel="alternate" hrefLang="x-default" href={canonicalUrl} />

      {/* lang attribute on <html> */}
      <html lang={lang} />

      {/* Structured data */}
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(s)}
        </script>
      ))}
    </Helmet>
  )
}
