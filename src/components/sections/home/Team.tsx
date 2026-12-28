import { homeCopy } from '@/i18n/pages/home'
import { usePageCopy } from '@/i18n/localize'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { Container, Section } from '@/components/ui/Section'
import { TeamCards } from '@/components/ui/TeamCards'

/** The founder is introduced just above, in WhyKavelis. */
export function Team() {
  const copy = usePageCopy(homeCopy).team
  return (
    <Section className="bg-white">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <h2 className="section-heading">{copy.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-charcoal-700">{copy.intro}</p>
          </div>
          <ArrowLink to="/about#team">{copy.all}</ArrowLink>
        </div>
        <TeamCards ids={['haris', 'sohaib', 'ihtesham']} className="mt-12" />
      </Container>
    </Section>
  )
}
