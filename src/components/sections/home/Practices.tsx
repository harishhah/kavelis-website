import { homeCopy } from '@/i18n/pages/home'
import { usePageCopy } from '@/i18n/localize'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { Container } from '@/components/ui/Section'
import { ServiceIndex } from '@/components/sections/ServiceIndex'

export function Practices() {
  const copy = usePageCopy(homeCopy).practices
  return (
    <section className="bg-white pb-8 pt-16 md:pb-12 md:pt-24">
      <Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2 className="section-heading">{copy.title}</h2>
          <ArrowLink to="/services">{copy.all}</ArrowLink>
        </div>
        <ServiceIndex heading="h3" />
      </Container>
    </section>
  )
}
