import { homeCopy } from '@/i18n/pages/home'
import { usePageCopy } from '@/i18n/localize'
import { Container, Section } from '@/components/ui/Section'
import { ProcessSteps } from '@/components/ui/ProcessSteps'

export function Process() {
  const copy = usePageCopy(homeCopy).process
  return (
    <Section>
      <Container>
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
          <h2 className="section-heading lg:col-span-7">{copy.title}</h2>
          <p className="max-w-[44ch] text-lg leading-relaxed text-charcoal-600 lg:col-span-5">{copy.intro}</p>
        </div>
        <ProcessSteps className="mt-12" />
      </Container>
    </Section>
  )
}
