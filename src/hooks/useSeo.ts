import { useEffect } from 'react'
import { useI18n, type Language } from '@/i18n'
import { siteConfig } from '@/lib/site'

type JsonLd = Record<string, unknown>

interface SeoOptions {
  /** Page title segment; rendered as `${title} | Kavelis`. */
  title: string
  /** Full document title override, used when a different suffix is required. */
  fullTitle?: string
  description?: string
  /** Route path without the language prefix, e.g. "/careers". */
  path?: string
  /** Social sharing image path or absolute URL. Defaults to the site image. */
  image?: string
  type?: 'website' | 'article'
  noindex?: boolean
  /** Trail below the homepage. Emitted as BreadcrumbList. */
  breadcrumbs?: { name: string; path: string }[]
  /** Route-specific structured data, merged under a single JSON-LD script. */
  jsonLd?: JsonLd | JsonLd[]
}

export interface Head {
  title: string
  description: string
  canonical: string
  robots: string
  image: string
  type: 'website' | 'article'
  locale: string
  alternates: { hreflang: string; href: string }[]
  jsonLd: JsonLd[]
}

/**
 * Filled while a page renders on the server. scripts/prerender.mjs writes it
 * into the static HTML, so this hook is the only source of metadata.
 */
export const headCollector: { current: Head | null } = { current: null }

const origin = siteConfig.url.replace(/\/$/, '')

/** Public address of a route in one language. English has no prefix, Arabic lives under /ar. */
export function localizedUrl(path: string, lang: Language): string {
  if (lang === 'en') return `${origin}${path}`
  return `${origin}/ar${path === '/' ? '' : path}`
}

function buildHead(options: SeoOptions, lang: Language): Head {
  const { title, fullTitle, description, path = '/', image = '/og-image.png', type = 'website', noindex, breadcrumbs, jsonLd } = options
  const trail: JsonLd[] = breadcrumbs
    ? [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [{ name: 'Kavelis', path: '/' }, ...breadcrumbs].map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: localizedUrl(item.path, lang),
          })),
        },
      ]
    : []
  return {
    title: fullTitle ?? `${title} | ${siteConfig.name}`,
    description: description ?? siteConfig.description,
    canonical: localizedUrl(path, lang),
    robots: noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    image: image.startsWith('http') ? image : `${origin}${image}`,
    type,
    locale: lang === 'ar' ? 'ar_AE' : 'en_US',
    alternates:
      noindex
        ? []
        : [
            { hreflang: 'en', href: localizedUrl(path, 'en') },
            { hreflang: 'ar', href: localizedUrl(path, 'ar') },
            { hreflang: 'x-default', href: localizedUrl(path, 'en') },
          ],
    jsonLd: [...trail, ...(jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [])],
  }
}

function setMeta(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.content = content
}

function addLink(attributes: Record<string, string>): void {
  const link = document.createElement('link')
  Object.entries(attributes).forEach(([name, value]) => link.setAttribute(name, value))
  document.head.appendChild(link)
}

function applyHead(head: Head): void {
  document.title = head.title
  setMeta('name', 'description', head.description)
  setMeta('name', 'robots', head.robots)
  setMeta('property', 'og:type', head.type)
  setMeta('property', 'og:locale', head.locale)
  setMeta('property', 'og:url', head.canonical)
  setMeta('property', 'og:title', head.title)
  setMeta('property', 'og:description', head.description)
  setMeta('property', 'og:image', head.image)
  setMeta('name', 'twitter:title', head.title)
  setMeta('name', 'twitter:description', head.description)
  setMeta('name', 'twitter:image', head.image)

  document.head.querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang], #route-jsonld').forEach((node) => node.remove())
  addLink({ rel: 'canonical', href: head.canonical })
  head.alternates.forEach(({ hreflang, href }) => addLink({ rel: 'alternate', hreflang, href }))
  if (head.jsonLd.length > 0) {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = 'route-jsonld'
    script.textContent = JSON.stringify(head.jsonLd)
    document.head.appendChild(script)
  }
}

/** Page title, description, canonical, language alternates, social tags, and structured data. */
export function useSeo(options: SeoOptions): void {
  const { lang } = useI18n()
  const head = buildHead(options, lang)
  if (import.meta.env.SSR) headCollector.current = head

  // Structured data is usually defined inline, so compare by value.
  const key = JSON.stringify(head)
  useEffect(() => applyHead(JSON.parse(key) as Head), [key])
}
