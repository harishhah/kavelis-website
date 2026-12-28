import { serviceGroups } from '@/data/home'
import { useSeo } from '@/hooks/useSeo'
import { useI18n } from '@/i18n'
import { absoluteUrl } from '@/lib/site'
import { ServiceIndex } from '@/components/sections/ServiceIndex'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { Button } from '@/components/ui/Button'
import { CtaBand } from '@/components/ui/CtaBand'
import { PageHero } from '@/components/ui/PageHero'
import { ProcessSteps } from '@/components/ui/ProcessSteps'
import { Container, Section } from '@/components/ui/Section'

export default function Services() {
  const { t, lang } = useI18n()
  const copy = t.servicesPage
  const prefix = lang === 'ar' ? '/ar' : ''

  useSeo({
    title: copy.seoTitle,
    description: copy.seoDescription,
    path: '/services',
    breadcrumbs: [{ name: t.nav.services, path: '/services' }],
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: serviceGroups
        .flatMap((group) => group.services)
        .map((id, index) => ({ '@type': 'ListItem', position: index + 1, name: t.services[id].title, url: absoluteUrl(`${prefix}/services/${id}`) })),
    },
  })

  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} description={copy.description}>
        <div className="flex flex-wrap gap-3">
          <Button to="/book-consultation">{t.common.bookConsultation}</Button>
          <Button to="/pricing" variant="secondary">{copy.viewPricing}</Button>
        </div>
      </PageHero>

      <section className="bg-white py-12 md:py-16">
        <Container>
          <ServiceIndex />
        </Container>
      </section>

      <Section className="border-t border-navy-200 bg-ivory">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className="section-heading">{copy.processTitle}</h2>
            <ArrowLink to="/about#process">{copy.processLink}</ArrowLink>
          </div>
          <ProcessSteps compact className="mt-10" />
        </Container>
      </Section>

      <CtaBand title={copy.ctaTitle} description={copy.ctaDescription} primaryLabel={t.common.startProject} secondaryLabel={copy.ctaSecondary} secondaryTo="/solutions" />
    </>
  )
}
