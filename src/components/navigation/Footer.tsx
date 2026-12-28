import { Link } from 'react-router-dom'
import { Mail, Phone } from 'lucide-react'
import { solutionLinks, type ServiceId } from '@/data/home'
import { useI18n } from '@/i18n'
import { siteConfig } from '@/lib/site'
import { formatYear } from '@/lib/utils'
import { Logo } from '@/components/ui/Logo'
import { LanguageSwitch } from '@/components/navigation/LanguageSwitch'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

const linkClass = 'link-underline text-sm text-navy-300 transition-colors hover:text-white'
/** The main landing pages; the rest are one click away on /services. */
const footerServices: ServiceId[] = [
  'custom-software-development',
  'erp-development',
  'saas-product-development',
  'business-automation',
  'ai-enabled-solutions',
  'wordpress-development',
  'woocommerce-development',
  'digital-marketing',
  'seo-services',
]
const headingClass = 'font-sans text-sm font-semibold text-gold-300'

export function Footer() {
  const { t } = useI18n()
  const phoneLabels = { uae: t.footer.uae, ksa: t.footer.ksa }

  const companyLinks = [
    { to: '/about', label: t.nav.about },
    { to: '/about#founder', label: t.footer.founder },
    { to: '/about#process', label: t.footer.process },
    { to: '/portfolio', label: t.footer.portfolio },
    { to: '/careers', label: t.footer.careers },
    { to: '/contact', label: t.nav.contact },
  ]

  const solutionsColumn = [
    ...solutionLinks.map((link) => ({ to: link.to, label: t.nav.solutionLinks[link.id].title })),
    { to: '/products', label: t.footer.products },
    { to: '/pricing', label: t.footer.pricing },
  ]

  return (
    <footer className="border-t border-white/10 bg-navy-950 text-navy-200">
      <div className="container-page">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo onDark />
            <p className="mt-6 max-w-xs font-display text-lg font-semibold leading-snug text-white">{t.common.slogan}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-navy-300">{t.footer.positioning}</p>
            <div className="mt-6">
              <p className={headingClass}>{t.footer.language}</p>
              <LanguageSwitch onDark className="mt-3" />
            </div>
          </div>

          <nav aria-label={t.footer.services} className="lg:col-span-2">
            <h2 className={headingClass}>{t.footer.services}</h2>
            <ul className="mt-5 space-y-3">
              {footerServices.map((id) => (
                <li key={id}>
                  <Link to={`/services/${id}`} className={linkClass}>
                    {t.services[id].title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services" className={linkClass}>
                  {t.nav.allServices}
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label={t.footer.solutions} className="lg:col-span-2">
            <h2 className={headingClass}>{t.footer.solutions}</h2>
            <ul className="mt-5 space-y-3">
              {solutionsColumn.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.footer.company} className="lg:col-span-2">
            <h2 className={headingClass}>{t.footer.company}</h2>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className={headingClass}>{t.footer.contact}</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a href={`mailto:${siteConfig.businessEmail}`} className="inline-flex items-center gap-2 text-white hover:text-gold-300">
                  <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-500" />
                  {siteConfig.businessEmail}
                </a>
              </li>
              {siteConfig.phones.map((phone) => (
                <li key={phone.id}>
                  <a href={`tel:${phone.tel}`} className="group inline-flex items-start gap-2">
                    <Phone aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                    <span>
                      <span dir="ltr" className="block font-medium text-white group-hover:text-gold-300">
                        {phone.display}
                      </span>
                      <span className="block text-xs text-navy-300">{phoneLabels[phone.id]}</span>
                    </span>
                  </a>
                </li>
              ))}
              {siteConfig.whatsapps.map((wa) => (
                <li key={wa.id}>
                  <a
                    href={wa.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whatsapp-link group inline-flex items-start gap-2.5"
                  >
                    <span className="whatsapp-icon mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#25D366]">
                      <WhatsAppIcon className="h-4 w-4 fill-navy-950" />
                    </span>
                    <span>
                      <span dir="ltr" className="block font-medium text-white group-hover:text-gold-300">
                        {wa.display}
                      </span>
                      <span className="block text-xs text-navy-300">{t.footer[wa.labelKey]}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="text-navy-300">
                {t.footer.hiring}:{' '}
                <a href={`mailto:${siteConfig.careersEmail}`} className="text-white hover:text-gold-300">
                  {siteConfig.careersEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-sm text-navy-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {formatYear()} Kavelis Solutions. {t.footer.rights}
          </p>
          <nav aria-label={t.footer.legal} className="flex gap-6">
            <Link to="/privacy" className={linkClass}>
              {t.footer.privacy}
            </Link>
            <Link to="/terms" className={linkClass}>
              {t.footer.terms}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
