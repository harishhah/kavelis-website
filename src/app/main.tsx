import { StrictMode, startTransition } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from '@/app/App'
import { LanguageProvider, basenameFor, languageFromPath } from '@/i18n'
import '@/styles/index.css'
import '@/styles/worlds.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element #root was not found in the document.')
}

const lang = languageFromPath(window.location.pathname)
document.documentElement.lang = lang
document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'

// Phones and laptops with little to spare get the same scenes, standing still.
const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
if (device.connection?.saveData || (device.deviceMemory ?? 8) <= 2 || (device.hardwareConcurrency ?? 8) <= 2) {
  document.documentElement.dataset.lite = ''
}

const app = (
  <StrictMode>
    <LanguageProvider lang={lang}>
      <BrowserRouter basename={basenameFor(lang)}>
        <App />
      </BrowserRouter>
    </LanguageProvider>
  </StrictMode>
)

// Hydrate the prerendered page. Start fresh when there is none (dev server) or
// when the address carries a plan/product choice the static page cannot know.
const prerendered = rootElement.hasChildNodes() && !/[?&](plan|product)=/.test(window.location.search)
if (prerendered) {
  // Let the finished page paint first, then hydrate in small slices so scrolling and taps stay responsive.
  requestAnimationFrame(() => setTimeout(() => startTransition(() => void hydrateRoot(rootElement, app))))
} else {
  createRoot(rootElement).render(app)
}
