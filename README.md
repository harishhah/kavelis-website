# Kavelis — Digital Platform

Corporate website for **Kavelis**, a technology partner for custom software, ERP and SaaS systems, WordPress websites, and digital marketing.

Built with **React 18**, **TypeScript (strict)**, **Vite**, **Tailwind CSS**, **React Router**, and **Lucide React**.

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Home |
| `/services`, `/services/:serviceId` | 25 services in three groups, each with its own page |
| `/products`, `/products/:productId` | 15 products with one-time starting prices |
| `/portfolio`, `/work/:caseStudyId` | Projects and case studies (`/work` redirects to `/portfolio`) |
| `/pricing` | Monthly plans |
| `/solutions` | Industries and business types |
| `/about` | Company, team, and process |
| `/book-consultation` | Consultation request; the team confirms the time by hand |
| `/contact` | Enquiry form; `?plan=` and `?product=` prefill a selection |
| `/careers` | Open roles and application form |
| `/privacy`, `/terms` | Legal pages |

Every page also exists in Arabic under `/ar`. Unknown addresses return a real 404 page.

## How pages are built

`npm run build` type-checks, builds the browser bundle, builds `src/app/entry-server.tsx` for Node, writes one HTML file per page (`scripts/prerender.mjs`), generates `sitemap.xml`, and checks the result (`scripts/check-seo.mjs`). The browser then hydrates that HTML. Code that runs during render must therefore not use `window` or `document`.

Each page sets its title, description, and structured data through `useSeo`. See [docs/SEO.md](docs/SEO.md) for the keyword map, Search Console setup, and monthly routine.

## Getting started

### Prerequisites

- Node.js 18+ (20 LTS recommended)
- npm 9+

### Installation

```bash
git clone <repository-url>
cd kavelis-digital-platform
npm install
```

### Development

```bash
npm run dev
```

Vite serves the app at `http://localhost:5173` with hot module replacement.

### Type checking

```bash
npm run typecheck
```

Runs the TypeScript project build (`tsc -b`) in strict mode with `noUnusedLocals`, `noUnusedParameters`, and `noUncheckedIndexedAccess`.

### Production build

```bash
npm run build
```

Outputs the static site to `dist/`. Preview it locally with:

```bash
npm run preview
```

## Environment variables

Copy `.env.example` to `.env` and fill in values as they become available:

| Variable | Purpose |
|----------|---------|
| `VITE_SITE_URL` | Production origin for canonical URLs, Open Graph tags, robots.txt, and sitemap (`https://kavelis.llc`). |
| `VITE_CONTACT_EMAIL` | Public business email. Rendered on the contact page and footer only when set. |
| `VITE_CONTACT_ENDPOINT` | HTTP endpoint accepting `POST` JSON project inquiries (Formspree form endpoint configured). When unset, the contact form shows an honest “not connected” state. |
| `VITE_GA_MEASUREMENT_ID` | Google Analytics 4 ID. Off when empty; loads only after the visitor accepts. |
| `VITE_GOOGLE_SITE_VERIFICATION` | Search Console HTML-tag value. |

The sitemap is generated at build time. `public/robots.txt` points to it.

### Contact form integration

The frontend does **not** pretend to submit successfully. Behavior:

1. **Endpoint configured** — the form POSTs JSON to `VITE_CONTACT_ENDPOINT` and reports success only on a successful response.
2. **Endpoint missing** — the form displays a clear “form delivery is not connected yet” message.

To enable delivery, deploy any endpoint that accepts:

```json
{
  "name": "string",
  "email": "string",
  "company": "string",
  "service": "string",
  "budget": "string",
  "timeline": "string",
  "message": "string",
  "reference": "optional — selected plan or product, e.g. \"Growth plan — $1,500/month\"",
  "submittedAt": "ISO-8601 timestamp"
}
```

Options include a transactional-email service (e.g. Resend, Postmark, AWS SES) behind a serverless function, or a form provider (e.g. Formspree) — wire the chosen provider to `VITE_CONTACT_ENDPOINT`. The previous repository contained an unused Express/Nodemailer prototype with unrelated default credentials; it has been removed intentionally.

## Email backend (Nodemailer)

Netlify Functions in `netlify/` send form submissions over SMTP:

| Endpoint | Sends |
|----------|-------|
| `POST /api/contact` | Notification to `CONTACT_INBOX` + confirmation to the client (`netlify/emails/client.ts`, info signature) |
| `POST /api/careers` | Notification to `CAREERS_INBOX` + confirmation to the applicant (`netlify/emails/careers.ts`, careers signature) |

Confirmations follow the visitor's site language (English or Arabic). Notifications are always in English, and replying to one reaches the person who submitted the form.

**To switch on:**

1. In Netlify → Site configuration → Environment variables, set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, and `CAREERS_FROM` (see `.env.example`). Never prefix these with `VITE_`.
2. Set `VITE_CONTACT_ENDPOINT=/api/contact` and `VITE_APPLICATION_ENDPOINT=/api/careers`, then redeploy. Until then the forms keep using the existing Formspree endpoint.
3. Make sure the sending domain has SPF and DKIM records for your SMTP provider, or confirmations may land in spam.

**Preview templates** without sending anything: `npm run email:preview`, then open `email-previews/*.html`.

**Signatures:** `public/email/kavelis-signature-*.png` are rendered from the source SVGs in `src/public/svg/`. Emails use PNG because Gmail and Outlook do not display SVG. Regenerate the PNGs if a signature changes.

## Project structure

```
src/
  app/                 # App shell, entry point, routing (lazy-loaded pages)
  components/
    layout/            # Layout primitives (reserved)
    navigation/        # Navbar, Footer
    sections/home/     # Home page sections
    ui/                # Button, Badge, Reveal, Accordion, form fields, etc.
  pages/               # Route-level pages
  data/                # Centralized, typed content (services, products, FAQs…)
  types/               # Shared TypeScript interfaces
  hooks/               # useSeo, useReveal, useScrollManager
  lib/                 # Utilities and site configuration
  styles/              # Global styles and design tokens (Tailwind entry)
public/                # Static assets (favicon)
```

## Content editing

All business content is centralized and typed:

- **Services** — `src/data/services.ts` and `src/data/servicesExtra.ts` (also search titles, descriptions, and FAQs); Arabic in `src/i18n/data/`
- **Team** — text in `src/i18n/en.ts` and `ar.ts`; photos in `public/team/`
- **Marketplace products (15) & categories** — `src/data/marketplace.ts` (entries marked `isPlaceholder: true` are proposed pricing examples — confirm commercial terms before publishing)
- **Case studies** — `src/data/caseStudies.ts` (add outcomes only with evidence)
- **Subscription plans, request system, pricing FAQs** — `src/data/pricing.ts` (Starter $950/mo, Growth $1,500/mo, Scale $3,000/mo — names, prices, and inclusions are the commercial offer; keep copy in sync)
- **Industries** — `src/data/industries.ts`
- **Page text, FAQs, and process** — `src/i18n/` (English and Arabic)

## Design system

Brand tokens live in `tailwind.config.js`, derived from the Kavelis identity:

| Token | Value | Role |
|-------|-------|------|
| `navy-950` | `#111629` | Primary navy — text, dark sections, footer, primary buttons |
| `navy-900` | `#171D31` | Secondary navy — button hover, dark panels |
| `gold-500` | `#C58D3E` | Brand gold — accents, featured borders, indicators |
| `gold-600` | `#AA742D` | Gold hover |
| `gold-700` | `#8C5E22` | Accessible gold text on light surfaces (links, active nav, eyebrows) |
| `gold-100` | `#F5EBDD` | Pale gold — highlighted areas, selection |
| `slate-500` / `charcoal-500` | `#5B6473` | Supporting text |
| `charcoal-400` | `#8D95A2` | Muted gray |
| `canvas` | `#F7F7F7` | Warm white page background |
| `navy-100` | `#E7E9ED` | Border gray |
| `success` | `#21865B` | Success states |
| `warning` | `#B7791F` | Warning states |
| `error` | `#C43D43` | Error states |

Additional principles:

- Archivo headings, IBM Plex Sans text (Arabic: IBM Plex Sans Arabic), generous spacing on a warm white canvas
- White content surfaces; pale gold highlights; navy reserved for feature bands, footer, and primary buttons
- Gold used selectively — active nav, links, eyebrows, accents, featured tiers
- No teal/mint palette, neon gradients, glassmorphism, or particle effects
- Reduced-motion support and visible focus states

## The worlds (animated diagrams)

The homepage journey and the service page headers use six diagrams in `src/components/worlds/`, driven by `src/styles/worlds.css`. There is no animation library.

- Text and diagram labels: `src/i18n/pages/worlds.ts`. Order, colours, and linked services: `src/data/worlds.ts`.
- Give every looping animation the `loop` class. `<Stage>` pauses loops that are off screen, and they stop for visitors who prefer reduced motion and on low-powered devices.
- Animate only `transform` and `opacity`. Scroll effects use CSS scroll timelines; browsers without them show the same scenes standing still.
- Never hide or delay text for an effect.

## Deployment

### Netlify

`netlify.toml` is configured:

- Build command: `npm run build`
- Publish directory: `dist`
- No SPA fallback: pages are static files, and unknown addresses get `404.html` with status 404
- Security headers and immutable asset caching

### Vercel / static hosts

Serve `dist/` with extensionless addresses (`/services` → `services.html`) and `404.html` for unknown paths. Do not add an SPA fallback.

## Pre-launch checklist

- [ ] Set `VITE_SITE_URL` to the confirmed production domain
- [ ] Set `VITE_CONTACT_EMAIL` to the confirmed business email (or leave empty to hide)
- [ ] Connect `VITE_CONTACT_ENDPOINT` to a real form backend and test end-to-end (including a `reference` from a plan/product CTA)
- [ ] Confirm marketplace pricing in `src/data/marketplace.ts` and flip `isPlaceholder` flags (remove the “Example” badges)
- [ ] Have legal counsel review `/privacy` and `/terms` before publishing
- [ ] Confirm the company details in `ORGANIZATION` (`src/lib/site.ts`), which are published as structured data
- [ ] Follow “After the first deployment” in [docs/SEO.md](docs/SEO.md)

## License

Private project. All rights reserved.
