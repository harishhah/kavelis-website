/** Google Analytics 4. Inactive until VITE_GA_MEASUREMENT_ID is set and the visitor accepts. */
export const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID ?? ''

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export function loadAnalytics(): void {
  if (!measurementId || window.gtag) return
  window.dataLayer = []
  // gtag.js expects the arguments object itself, not an array.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', measurementId, { send_page_view: false })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
  document.head.appendChild(script)
}

export function trackEvent(name: string, params: Record<string, string> = {}): void {
  window.gtag?.('event', name, params)
}
