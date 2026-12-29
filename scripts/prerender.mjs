/**
 * Renders every public page to static HTML after `vite build`.
 *
 * Crawlers and visitors receive the finished page: text, links, metadata,
 * language alternates, and structured data. React then hydrates it. Routes and
 * metadata come from the app itself (src/app/entry-server.tsx and useSeo), so
 * there is no second list to keep in sync.
 *
 * Pages are written as `services.html`, not `services/index.html`: Netlify then
 * serves /services directly instead of redirecting to /services/, which keeps
 * canonical URLs, internal links, and the sitemap on one address.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const template = readFileSync(join(dist, 'index.html'), 'utf8')
const manifestPath = join(dist, 'route-manifest.json')
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
const server = await import(pathToFileURL(join(root, 'node_modules', '.kavelis-ssr', 'entry-server.js')).href)

const escapeHtml = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Preloads for the page's own chunk and its imports, so the browser does not discover them one by one. */
function preloads(page) {
  const files = new Set()
  const visit = (key) => {
    const chunk = manifest[key]
    if (!chunk || chunk.isEntry || files.has(chunk.file)) return
    files.add(chunk.file)
    chunk.imports?.forEach(visit)
  }
  visit(`src/pages/${page}.tsx`)
  return [...files]
    .filter((file) => !template.includes(file))
    .map((file) => `<link rel="modulepreload" fetchpriority="low" crossorigin href="/${file}" />`)
}

function headTags(head, page) {
  const meta = (attr, key, content) => `<meta ${attr}="${key}" content="${escapeHtml(content)}" />`
  return [
    `<title>${escapeHtml(head.title)}</title>`,
    meta('name', 'description', head.description),
    meta('name', 'robots', head.robots),
    ...(server.googleVerification ? [meta('name', 'google-site-verification', server.googleVerification)] : []),
    `<link rel="canonical" href="${escapeHtml(head.canonical)}" />`,
    ...head.alternates.map(({ hreflang, href }) => `<link rel="alternate" hreflang="${hreflang}" href="${escapeHtml(href)}" />`),
    meta('property', 'og:type', head.type),
    meta('property', 'og:locale', head.locale),
    meta('property', 'og:url', head.canonical),
    meta('property', 'og:title', head.title),
    meta('property', 'og:description', head.description),
    meta('property', 'og:image', head.image),
    meta('name', 'twitter:title', head.title),
    meta('name', 'twitter:description', head.description),
    meta('name', 'twitter:image', head.image),
    ...(head.jsonLd.length > 0
      ? [`<script type="application/ld+json" id="route-jsonld">${JSON.stringify(head.jsonLd).replace(/</g, '\\u003c')}</script>`]
      : []),
    ...preloads(page),
  ].join('\n    ')
}

async function writePage({ path, page }, lang, file) {
  const { html, head } = await server.render(path, lang)
  const output = template
    .replace('<html lang="en">', `<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">`)
    .replace(/<title>[\s\S]*?<\/title>/, () => headTags(head, page))
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)
  const target = join(dist, file)
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, output)
  return head
}

const fileFor = (path, lang) => {
  if (path === '/') return lang === 'en' ? 'index.html' : 'ar.html'
  return `${lang === 'en' ? '' : 'ar/'}${path.slice(1)}.html`
}

const sitemap = []
let pages = 0
// One at a time: the server render reports its metadata through shared state.
for (const route of server.routes) {
  for (const lang of route.languages) {
    const head = await writePage(route, lang, fileFor(route.path, lang))
    pages += 1
    if (head.robots.startsWith('noindex')) continue
    sitemap.push(
      [
        '  <url>',
        `    <loc>${escapeHtml(head.canonical)}</loc>`,
        ...head.alternates.map(({ hreflang, href }) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${escapeHtml(href)}" />`),
        '  </url>',
      ].join('\n'),
    )
  }
}

// Served by Netlify with a real 404 status for unknown addresses.
await writePage({ path: '/404', page: 'NotFound' }, 'en', '404.html')
await writePage({ path: '/404', page: 'NotFound' }, 'ar', 'ar/404.html')

writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemap.join('\n')}\n</urlset>\n`,
)
rmSync(manifestPath, { force: true })
console.log(`[prerender] ${pages} pages, ${sitemap.length} in the sitemap, plus 404 pages.`)
