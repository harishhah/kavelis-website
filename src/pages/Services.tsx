import { pillars } from '@/data/home'
import { useServices } from '@/i18n/data/services'
import { homeCopy } from '@/i18n/pages/home'
import { usePageCopy } from '@/i18n/localize'
import { useSeo } from '@/hooks/useSeo'
import { useI18n } from '@/i18n'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { Button } from '@/components/ui/Button'
import { CtaBand } from '@/components/ui/CtaBand'
import { PageHero } from '@/components/ui/PageHero'
import { ProcessSteps } from '@/components/ui/ProcessSteps'
import { Container, Section } from '@/components/ui/Section'

export default function Services() {
  const { t } = useI18n()
  const copy = t.servicesPage
  const home = usePageCopy(homeCopy).practices
  const services = useServices()

  useSeo({
    title: copy.seoTitle,
    description: copy.seoDescription,
    path: '/services',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: services.map((service, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Service',
          name: service.title,
          description: service.shortDescription,
          url: `https://kavelis.llc/services/${service.id}`,
          provider: { '@type': 'Organization', name: 'Kavelis Solutions' },
        },
      })),
    },
  })

  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} description={copy.description}>
        <div className="flex flex-wrap gap-3">
          <Button to="/contact">{t.common.startProject}</Button>
          <Button to="/pricing" variant="secondary">{copy.viewPricing}</Button>
        </div>
      </PageHero>

      <section className="py-6 md:py-10">
        <Container>
          {pillars.map(({ id, main, also }) => {
            const category = t.home.whatWeDo.pillars[id]
            const useCases = services.find((service) => service.id === main)?.useCases ?? []
            return (
              <article key={id} id={id} className="grid scroll-mt-24 gap-x-14 gap-y-8 border-b border-navy-300 py-12 last:border-b-0 md:py-14 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <h2 className="text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.02em] text-navy-950 sm:text-4xl">{category.title}</h2>
                  <p className="mt-4 max-w-[50ch] text-lg leading-relaxed text-charcoal-700">{category.description}</p>
                  <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
                    <ArrowLink to={`/services/${main}`} label={`${copy.viewService}: ${category.title}`}>{copy.viewService}</ArrowLink>
                    {also.map((serviceId) => (
                      <ArrowLink key={serviceId} to={`/services/${serviceId}`}>{t.services[serviceId].title}</ArrowLink>
                    ))}
                  </div>
                </div>
                <dl className="space-y-5 text-base leading-relaxed lg:col-span-6">
                  <div>
                    <dt className="font-semibold text-navy-950">{home.solves}</dt>
                    <dd className="mt-1 text-charcoal-700">{category.solves}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-navy-950">{home.uses}</dt>
                    {useCases.map((item) => (
                      <dd key={item} className="mt-1 text-charcoal-700">{item}</dd>
                    ))}
                  </div>
                </dl>
              </article>
            )
          })}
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
