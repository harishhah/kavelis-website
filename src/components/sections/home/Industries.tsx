import { useIndustries } from '@/i18n/data/careers'
import { homeCopy } from '@/i18n/pages/home'
import { usePageCopy } from '@/i18n/localize'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { Container, Section } from '@/components/ui/Section'

export function Industries() {
  const copy = usePageCopy(homeCopy).industries
  const industries = useIndustries()
  return (
    <Section className="bg-ivory">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <h2 className="section-heading">{copy.title}</h2>
            <p className="mt-4 max-w-[56ch] text-lg text-charcoal-700">{copy.intro}</p>
          </div>
          <ArrowLink to="/solutions">{copy.all}</ArrowLink>
        </div>
        <ul className="mt-10 grid gap-px bg-navy-200 sm:grid-cols-2">
          {industries.map((industry) => (
            <li key={industry.id} className="bg-white p-7 sm:p-9">
              <h3 className="font-display text-xl font-semibold text-navy-950">{industry.title}</h3>
              <p className="mt-2 max-w-[56ch] text-base leading-relaxed text-charcoal-700">{industry.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
