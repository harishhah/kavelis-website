import { useI18n } from '@/i18n'
import { homeCopy } from '@/i18n/pages/home'
import { usePageCopy } from '@/i18n/localize'
import { Accordion } from '@/components/ui/Accordion'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { Container, Section } from '@/components/ui/Section'

/** Questions shown on the homepage; the contact page carries the full list. */
const homeQuestions = [1, 2, 4, 5, 6, 9]

export function HomeFaq() {
  const { t } = useI18n()
  const home = usePageCopy(homeCopy)
  const items = t.home.faq.items.map((item, index) => ({ id: `faq-${index}`, ...item })).filter((_, index) => homeQuestions.includes(index))

  return (
    <Section>
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <h2 className="section-heading">{t.home.faq.title}</h2>
          <ArrowLink to="/contact#faq" className="mt-6">{home.faqAll}</ArrowLink>
        </div>
        <Accordion items={items} className="lg:col-span-8" />
      </Container>
    </Section>
  )
}
