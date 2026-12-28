import { StrictMode } from 'react'
import { Writable } from 'node:stream'
import { renderToPipeableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from '@/app/App'
import { marketplaceProducts } from '@/data/marketplace'
import { portfolioEntries } from '@/data/portfolio'
import { caseStudies } from '@/data/caseStudies'
import { serviceGroups } from '@/data/home'
import { headCollector, type Head } from '@/hooks/useSeo'
import { LanguageProvider, basenameFor, type Language } from '@/i18n'

export const googleVerification = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION ?? ''

export interface Route {
  path: string
  /** Page component file in src/pages, used to preload its code. */
  page: string
  languages: Language[]
}

const both: Language[] = ['en', 'ar']

/** Every public page. Drives prerendering and the sitemap. */
export const routes: Route[] = [
  ...(
    [
      ['/', 'Home'],
      ['/services', 'Services'],
      ['/products', 'Products'],
      ['/portfolio', 'Portfolio'],
      ['/pricing', 'Pricing'],
      ['/solutions', 'Solutions'],
      ['/about', 'About'],
      ['/careers', 'Careers'],
      ['/contact', 'Contact'],
      ['/book-consultation', 'BookConsultation'],
      ['/privacy', 'Privacy'],
      ['/terms', 'Terms'],
    ] as const
  ).map(([path, page]) => ({ path, page, languages: both })),
  ...serviceGroups.flatMap((group) => group.services).map((id) => ({ path: `/services/${id}`, page: 'ServiceDetail', languages: both })),
  ...marketplaceProducts.map(({ id }) => ({ path: `/products/${id}`, page: 'ProductDetail', languages: both })),
  ...[...caseStudies, ...portfolioEntries].map(({ id }) => ({ path: `/work/${id}`, page: 'CaseStudy', languages: both })),
]

/** Renders a page to complete HTML, waiting for its lazy-loaded code. */
export function render(path: string, lang: Language): Promise<{ html: string; head: Head }> {
  return new Promise((resolve, reject) => {
    headCollector.current = null
    const base = basenameFor(lang)
    const location = lang === 'en' ? path : `/ar${path === '/' ? '' : path}`
    let html = ''
    const sink = new Writable({
      write(chunk: Buffer, _encoding, done) {
        html += chunk.toString()
        done()
      },
      final(done) {
        const head = headCollector.current
        if (head) resolve({ html, head })
        else reject(new Error(`${location} rendered without useSeo()`))
        done()
      },
    })
    const stream = renderToPipeableStream(
      <StrictMode>
        <LanguageProvider lang={lang}>
          <StaticRouter basename={base} location={location}>
            <App />
          </StaticRouter>
        </LanguageProvider>
      </StrictMode>,
      {
        // One uninterrupted document: never split large sections into deferred chunks.
        progressiveChunkSize: Number.MAX_SAFE_INTEGER,
        onAllReady: () => stream.pipe(sink),
        onError: reject,
      },
    )
  })
}
