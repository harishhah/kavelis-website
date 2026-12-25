import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { pillars } from '@/data/home'
import { useI18n } from '@/i18n'
import { homeCopy } from '@/i18n/pages/home'
import { usePageCopy } from '@/i18n/localize'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { Container } from '@/components/ui/Section'

/** The seven service categories as one index; each row opens its service page. */
export function Practices() {
  const { t } = useI18n()
  const copy = usePageCopy(homeCopy).practices
  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2 className="section-heading">{copy.title}</h2>
          <ArrowLink to="/services">{copy.all}</ArrowLink>
        </div>
        <ul className="mt-10 border-b border-navy-300">
          {pillars.map(({ id, main }) => {
            const service = t.home.whatWeDo.pillars[id]
            return (
              <li key={id} className="border-t border-navy-300">
                <Link to={`/services/${main}`} className="group grid gap-x-10 gap-y-2 py-6 lg:grid-cols-[1fr_1.15fr_auto] lg:items-baseline">
                  <h3 className="font-display text-xl font-semibold leading-snug text-navy-950 group-hover:text-gold-700 sm:text-2xl">{service.title}</h3>
                  <p className="max-w-[60ch] text-base leading-relaxed text-charcoal-700">{service.description}</p>
                  <ArrowRight aria-hidden="true" className="hidden h-5 w-5 self-center text-gold-700 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1 lg:block" />
                </Link>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
