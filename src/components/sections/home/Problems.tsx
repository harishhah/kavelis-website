import { homeCopy } from '@/i18n/pages/home'
import { usePageCopy } from '@/i18n/localize'
import { Container, Section } from '@/components/ui/Section'

/** Symptoms in the reader's words (loose point), each with what replaces it (square). */
export function Problems() {
  const copy = usePageCopy(homeCopy).problems
  return (
    <Section>
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <h2 className="section-heading">{copy.title}</h2>
          <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-charcoal-600">{copy.intro}</p>
        </div>
        <ul className="lg:col-span-8">
          {copy.items.map((item) => (
            <li key={item.symptom} className="grid gap-x-8 gap-y-3 border-t border-navy-200 py-6 last:border-b sm:grid-cols-[1.35fr_1fr] sm:py-7">
              <p className="flex gap-4 font-display text-xl font-semibold leading-snug text-navy-950 sm:text-[1.4rem]">
                <span aria-hidden="true" className="mt-2 h-3 w-3 shrink-0 rounded-full bg-navy-300" />
                {item.symptom}
              </p>
              <p className="flex gap-4 text-base leading-relaxed text-charcoal-700 sm:pt-1">
                <span aria-hidden="true" className="mt-1.5 h-3 w-3 shrink-0 bg-gold-500" />
                {item.answer}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
