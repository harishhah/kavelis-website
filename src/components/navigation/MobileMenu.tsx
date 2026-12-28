import { useId, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Mail, Plus } from 'lucide-react'
import { serviceGroups, solutionLinks } from '@/data/home'
import { useI18n } from '@/i18n'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { LanguageSwitch } from '@/components/navigation/LanguageSwitch'

const rowClass =
  'flex w-full items-center justify-between gap-4 py-4 text-start font-display text-2xl font-semibold leading-tight transition-colors'
const subLinkClass = 'flex min-h-11 items-center py-2 text-base transition-colors hover:text-gold-300'

/** Three bars that climb like the steps in the logo, and cross into an X when open. */
export function MenuIcon({ open }: { open: boolean }) {
  const bar = 'absolute end-0 h-0.5 rounded-full transition-all duration-300 ease-out-expo'
  return (
    <span aria-hidden="true" className="relative block h-4 w-[22px]">
      <span className={cn(bar, open ? 'top-[7px] w-[22px] rotate-45 bg-navy-950' : 'top-0 w-[10px] bg-gold-400')} />
      <span className={cn(bar, 'top-[7px] w-4', open ? 'scale-x-0 bg-navy-950 opacity-0' : 'bg-white')} />
      <span className={cn(bar, 'w-[22px]', open ? 'top-[7px] -rotate-45 bg-navy-950' : 'top-[14px] bg-white')} />
    </span>
  )
}

function MenuGroup({ label, active, children }: { label: string; active: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <li className="border-b border-navy-700">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
        className={cn(rowClass, active || open ? 'text-gold-300' : 'text-white')}
      >
        {label}
        <Plus aria-hidden="true" className={cn('h-6 w-6 shrink-0 text-gold-400 transition-transform duration-300', open && 'rotate-45')} />
      </button>
      <ul id={id} hidden={!open} className="mb-5 border-s-2 border-gold-500 ps-5">
        {children}
      </ul>
    </li>
  )
}

/** Contents of the full-screen mobile menu. Mounted only while the menu is open. */
export function MobileMenu() {
  const { t } = useI18n()
  const { pathname } = useLocation()
  const under = (...prefixes: string[]) => prefixes.some((prefix) => pathname.startsWith(prefix))
  const whatsapp = siteConfig.whatsapps[0]

  const groupLink = (to: string, label: string, strong = false) => (
    <li key={to}>
      <Link to={to} aria-current={pathname === to ? 'page' : undefined} className={cn(subLinkClass, strong ? 'font-semibold text-gold-300' : 'text-navy-100')}>
        {label}
      </Link>
    </li>
  )

  return (
    <nav aria-label={t.nav.mobile} className="container-page flex min-h-full flex-col pb-8 pt-3">
      <ul className="menu-stagger">
        {serviceGroups.map((group) => (
          <MenuGroup key={group.id} label={t.serviceGroups[group.id].title} active={group.services.some((id) => pathname === `/services/${id}`)}>
            {group.services.map((id) => groupLink(`/services/${id}`, t.services[id].title))}
          </MenuGroup>
        ))}
        <MenuGroup label={t.nav.solutions} active={under('/solutions', '/products', '/pricing')}>
          {solutionLinks.map((link) => (
            <li key={link.id}>
              <Link to={link.to} className={cn(subLinkClass, 'text-navy-100')}>{t.nav.solutionLinks[link.id].title}</Link>
            </li>
          ))}
          {groupLink('/products', t.nav.solutionsFooter.catalog, true)}
          {groupLink('/pricing', t.nav.solutionsFooter.pricing, true)}
        </MenuGroup>
        {[
          { to: '/portfolio', label: t.nav.work, active: under('/portfolio', '/work') },
          { to: '/about', label: t.nav.about, active: under('/about') },
          { to: '/contact', label: t.nav.contact, active: under('/contact') },
        ].map((link) => (
          <li key={link.to} className="border-b border-navy-700">
            <Link
              to={link.to}
              aria-current={pathname === link.to ? 'page' : undefined}
              className={cn(rowClass, link.active ? 'text-gold-300' : 'text-white hover:text-gold-300')}
            >
              {link.label}
              <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 text-navy-300 rtl:-scale-x-100" />
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-8">
        <Button to="/book-consultation" className="h-14 w-full text-base">
          {t.common.bookConsultation}
          <ArrowRight aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
        </Button>
        <div className="mt-5 flex items-center justify-between gap-3">
          <LanguageSwitch onDark className="h-11" />
          <div className="flex gap-2">
            {whatsapp ? (
              <a
                href={whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${whatsapp.display}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 hover:border-gold-400"
              >
                <WhatsAppIcon className="h-5 w-5 fill-[#25D366]" />
              </a>
            ) : null}
            <a
              href={`mailto:${siteConfig.businessEmail}`}
              aria-label={siteConfig.businessEmail}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-gold-400 hover:border-gold-400"
            >
              <Mail aria-hidden="true" className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
