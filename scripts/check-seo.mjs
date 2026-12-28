/**
 * Checks the built site for the SEO faults that are easy to reintroduce.
 * Runs after every build and fails it when something is wrong.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('../dist', import.meta.url))
const files = readdirSync(dist, { recursive: true }).map(String).filter((file) => file.endsWith('.html'))
const problems = []
const seen = { title: new Map(), description: new Map() }
const decode = (text) => text.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
const pathOf = (file) => {
  const path = `/${relative('.', file).split(sep).join('/').replace(/\.html$/, '')}`
  return path === '/index' ? '/' : path
}
const pages = new Map(files.map((file) => [pathOf(file), readFileSync(join(dist, file), 'utf8')]))
const canonicals = new Set()

for (const [path, html] of pages) {
  const fail = (message) => problems.push(`${path}: ${message}`)
  const isError = path.endsWith('/404')
  const title = decode(/<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '')
  const description = decode(/<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '')
  const canonical = /<link rel="canonical" href="([^"]*)"/.exec(html)?.[1] ?? ''
  const body = html.slice(html.indexOf('<div id="root">'))

  const h1 = body.match(/<h1[\s>]/g)?.length ?? 0
  if (h1 !== 1) fail(`${h1} h1 elements`)
  if (/<img(?![^>]*\salt=)[^>]*>/.test(body)) fail('image without alt')
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json) } catch { fail('invalid JSON-LD') }
  }
  for (const [, href] of body.matchAll(/<a [^>]*?href="(\/[^"]*)"/g)) {
    const [target, hash] = decode(href).split('#')
    const page = pages.get(target.split('?')[0])
    if (page === undefined) fail(`broken link ${href}`)
    else if (hash && !page.includes(`id="${hash}"`)) fail(`missing anchor ${href}`)
  }
  for (const [, src] of body.matchAll(/<img [^>]*?src="(\/[^"]*)"/g)) if (!existsSync(join(dist, src))) fail(`missing image ${src}`)

  if (isError) {
    if (!html.includes('content="noindex')) fail('404 page is indexable')
    continue
  }
  if (title.length < 15 || title.length > 65) fail(`title is ${title.length} characters: ${title}`)
  if (description.length < 55 || description.length > 170) fail(`description is ${description.length} characters`)
  for (const [kind, value] of [['title', title], ['description', description]]) {
    if (seen[kind].has(value)) fail(`same ${kind} as ${seen[kind].get(value)}`)
    seen[kind].set(value, path)
  }
  if (new URL(canonical || 'https://missing').pathname !== path) fail(`canonical is ${canonical}`)
  canonicals.add(canonical)
  const text = body.replace(/<[^>]+>/g, ' ').split(/\s+/).length
  if (text < 200) fail(`only ${text} words in the HTML`)
}

const sitemap = [...readFileSync(join(dist, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]*)<\/loc>/g)].map((match) => match[1])
for (const url of sitemap) if (!canonicals.has(url)) problems.push(`sitemap lists ${url}, which is not a canonical page`)
for (const url of canonicals) if (!sitemap.includes(url)) problems.push(`${url} is missing from the sitemap`)

if (problems.length > 0) {
  console.error(`[seo] ${problems.length} problems\n${problems.join('\n')}`)
  process.exit(1)
}
console.log(`[seo] ${pages.size} pages checked: titles, descriptions, canonicals, headings, links, images, structured data, sitemap.`)
