import { Link } from 'react-router-dom'
import { serviceGroups } from '@/data/home'
import { useI18n } from '@/i18n'

/** All services by practice area; every row links to its own page. */
export function ServiceIndex({ heading: Heading = 'h2' }: { heading?: 'h2' | 'h3' }) {
  const { t } = useI18n()
  const Item = Heading === 'h2' ? 'h3' : 'h4'
  return (
    <div>
      {serviceGroups.map(({ id, services }) => (
        <section key={id} id={id} className="grid scroll-mt-24 gap-x-14 gap-y-6 border-t-2 border-navy-950 py-10 md:py-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Heading className="font-display text-2xl font-semibold leading-tight tracking-[-0.015em] text-navy-950 sm:text-3xl">{t.serviceGroups[id].title}</Heading>
            <p className="mt-3 max-w-[38ch] text-base leading-relaxed text-charcoal-700">{t.serviceGroups[id].intro}</p>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:-mt-5 lg:col-span-8">
            {services.map((serviceId) => (
              <li key={serviceId} className="border-b border-navy-200">
                <Link to={`/services/${serviceId}`} className="group block h-full py-4 sm:py-5">
                  <Item className="font-display text-lg font-semibold leading-snug text-navy-950 group-hover:text-gold-700">{t.services[serviceId].title}</Item>
                  <p className="mt-1.5 hidden text-[15px] leading-relaxed text-charcoal-700 sm:block">{t.services[serviceId].short}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
