/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Production origin used for canonical URLs and Open Graph tags. */
  readonly VITE_SITE_URL?: string
  /** Public business email shown on the contact page and footer (only when set). */
  readonly VITE_CONTACT_EMAIL?: string
  /**
   * Optional HTTP endpoint that accepts POST JSON project-inquiry submissions.
   * When unset, the contact form shows an honest "not connected" state.
   */
  readonly VITE_CONTACT_ENDPOINT?: string
  /** Google Analytics 4 measurement ID (G-XXXXXXX). Analytics stays off when unset. */
  readonly VITE_GA_MEASUREMENT_ID?: string
  /** Content value of the Search Console HTML-tag verification. */
  readonly VITE_GOOGLE_SITE_VERIFICATION?: string
  /** POST endpoint for job applications (e.g. /api/careers). Falls back to VITE_CONTACT_ENDPOINT. */
  readonly VITE_APPLICATION_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
