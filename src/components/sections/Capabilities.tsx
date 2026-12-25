import { homeCopy } from '@/i18n/pages/home'
import { usePageCopy } from '@/i18n/localize'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { Container, Section } from '@/components/ui/Section'

const links = [null, { to: '/portfolio' }, { to: '/work/regional-sales-dashboard' }, null, null]

/** Technologies Kavelis works with, each tied to something a visitor can check. */
export function Capabilities({ className }: { className?: string }) {
  const copy = usePageCopy(homeCopy).capabilities
  return (
    <Section className={className}>
      <Container className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="section-heading">{copy.title}</h2>
          <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-charcoal-700">{copy.intro}</p>
        </div>
        <dl className="lg:col-span-8">
          {copy.items.map((item, index) => {
            const link = links[index]
            return (
              <div key={item.area} className="grid gap-x-8 gap-y-1 border-t border-navy-300 py-5 last:border-b sm:grid-cols-[11rem_1fr]">
                <dt className="font-semibold text-gold-700">{item.area}</dt>
                <dd>
                  <p className="font-display text-xl font-semibold leading-snug text-navy-950">{item.tools}</p>
                  <p className="mt-1.5 max-w-[56ch] text-base leading-relaxed text-charcoal-700">{item.note}</p>
                  {link && item.link ? <ArrowLink to={link.to} className="mt-3">{item.link}</ArrowLink> : null}
                </dd>
              </div>
            )
          })}
        </dl>
      </Container>
    </Section>
  )
}
