import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { useI18n } from '@/i18n'
import { useServices } from '@/i18n/data/services'
import { pillars, serviceGroups, serviceProjects, type ServiceId } from '@/data/home'
import { useProjects } from '@/i18n/data/work'
import { homeCopy } from '@/i18n/pages/home'
import { usePageCopy } from '@/i18n/localize'
import { miscCopy } from '@/i18n/pages/misc'
import { useSeo } from '@/hooks/useSeo'
import { ORGANIZATION, absoluteUrl } from '@/lib/site'
import { Accordion } from '@/components/ui/Accordion'
import { Button } from '@/components/ui/Button'
import { Container, Section } from '@/components/ui/Section'
import { ProcessSteps } from '@/components/ui/ProcessSteps'
import { CtaBand } from '@/components/ui/CtaBand'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { Scene } from '@/components/worlds/scenes'
import { worldForService, worlds } from '@/data/worlds'
import NotFound from '@/pages/NotFound'

const arrow = 'h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5'

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-base leading-relaxed text-charcoal-700">
          <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-gold-600" />
          {item}
        </li>
      ))}
    </ul>
  )
}

export default function ServiceDetail() {
  const { serviceId } = useParams<{ serviceId: string }>()
  const { t, lang } = useI18n()
  const copy = usePageCopy(miscCopy).service
  const home = usePageCopy(homeCopy).practices
  const allProjects = useProjects()
  const services = useServices()
  const service = services.find((item) => item.id === serviceId)

  const path = `/services/${serviceId ?? ''}`

  useSeo({
    title: service ? (service.seoTitle ?? service.title) : copy.notFound,
    description: service?.seoDescription ?? service?.shortDescription,
    path,
    noindex: !service,
    breadcrumbs: service ? [{ name: t.nav.services, path: '/services' }, { name: service.title, path }] : undefined,
    jsonLd: service
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.title,
            serviceType: service.title,
            description: service.seoDescription ?? service.shortDescription,
            url: absoluteUrl(`${lang === 'ar' ? '/ar' : ''}${path}`),
            provider: ORGANIZATION,
            areaServed: ['Saudi Arabia', 'United Arab Emirates', 'United Kingdom', 'United States'].map((name) => ({ '@type': 'Country', name })),
          },
          ...(service.faqs ? [
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: service.faqs.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: { '@type': 'Answer', text: item.answer },
              })),
            },
          ] : []),
        ]
      : undefined,
  })

  if (!service) return <NotFound />

  const category = pillars.find((pillar) => pillar.main === service.id)
  const problem = category ? t.home.whatWeDo.pillars[category.id] : service.solves && service.who ? { solves: service.solves, who: service.who } : undefined
  const projects = (serviceProjects[service.id as ServiceId] ?? []).flatMap((id) => allProjects.find((project) => project.id === id) ?? [])

  // Neighbours in the same practice area, starting after this one, so every page gets linked.
  const group = serviceGroups.find((item) => item.services.includes(service.id as ServiceId))?.services ?? []
  const position = group.indexOf(service.id as ServiceId)
  const related = [1, 2, 3].flatMap((step) => services.find((item) => item.id === group[(position + step) % group.length]) ?? [])

  const world = worldForService(service.id)

  return (
    <>
      <section className="sky overflow-hidden text-white" style={{ backgroundColor: worlds.find((item) => item.id === world)?.sky }}>
        <Container className="section-tight grid items-center gap-x-10 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-200 transition-colors hover:text-white"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
              {copy.all}
            </Link>
            <div className="mt-6 flex items-start gap-5">
              <div className="max-w-3xl">
                <p className="eyebrow !text-gold-300">{copy.eyebrow}</p>
                <h1 className="mt-4 text-4xl font-semibold leading-[1.06] tracking-[-0.025em] sm:text-5xl xl:text-6xl">{service.title}</h1>
                <p className="lead mt-5 !text-navy-100">{service.description}</p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/contact" className="group">
                {t.common.startProject}
                <ArrowRight aria-hidden="true" className={arrow} />
              </Button>
              <Button to="/book-consultation" variant="secondary">{t.common.bookConsultation}</Button>
            </div>
            {problem ? (
              <dl className="mt-10 grid gap-x-12 gap-y-6 border-t border-white/25 pt-6 text-[17px] leading-relaxed sm:grid-cols-2">
                <div>
                  <dt className="font-semibold text-gold-300">{home.solves}</dt>
                  <dd className="mt-1 max-w-[48ch] text-navy-100">{problem.solves}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-gold-300">{copy.who}</dt>
                  <dd className="mt-1 max-w-[48ch] text-navy-100">{problem.who}</dd>
                </div>
              </dl>
            ) : null}
          </div>
          <Scene id={world} className="mx-auto w-full max-w-[30rem] lg:col-span-5 lg:max-w-none" />
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid gap-x-14 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="section-heading">{copy.outcomes}</h2>
              <ul className="mt-8">
                {service.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-4 border-t border-navy-300 py-5 font-display text-xl font-semibold leading-snug text-navy-950 last:border-b">
                    <span aria-hidden="true" className="mt-1.5 h-3 w-3 shrink-0 bg-gold-500" />
                    {outcome}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-ivory p-7 sm:p-8 lg:col-span-5 lg:self-start">
              <h2 className="text-xl font-semibold text-navy-950">{copy.engagement}</h2>
              <ul className="mt-4">
                {service.engagementOptions.map((option) => (
                  <li key={option} className="border-t border-navy-200 py-3.5 text-base text-charcoal-700">
                    {option}
                  </li>
                ))}
              </ul>
              <Button to="/pricing" variant="secondary" className="mt-4">
                {copy.pricing}
              </Button>
            </div>
            <div className="lg:col-span-6">
              <h2 className="text-2xl font-semibold tracking-[-0.01em] text-navy-950">{copy.deliverables}</h2>
              <CheckList items={service.deliverables} />
            </div>
            <div className="lg:col-span-6">
              <h2 className="text-2xl font-semibold tracking-[-0.01em] text-navy-950">{copy.useCases}</h2>
              <CheckList items={service.useCases} />
            </div>
          </div>
        </Container>
      </Section>

      {service.details ? (
        <Section className="border-t border-navy-200 bg-ivory">
          <Container className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
            <h2 className="section-heading lg:col-span-4">{copy.detailsTitle}</h2>
            <div className="lg:col-span-8">
              {service.details.map((item) => (
                <div key={item.title} className="border-t border-navy-300 py-7 first:border-t-0 first:pt-0">
                  <h3 className="font-display text-xl font-semibold text-navy-950 sm:text-2xl">{item.title}</h3>
                  <p className="mt-3 max-w-[66ch] text-[17px] leading-relaxed text-charcoal-700">{item.body}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {projects.length > 0 ? (
        <Section className="border-t border-navy-200 bg-white">
          <Container>
            <h2 className="section-heading">{copy.examples}</h2>
            <div className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {service.offerings ? (
        <Section dark>
          <Container>
            <p className="eyebrow text-gold-300">{copy.includedEyebrow}</p>
            <h2 className="section-heading mt-3 !text-white">{copy.includedTitle}</h2>
            <ul className="mt-10 grid gap-x-12 sm:grid-cols-2">
              {service.offerings.map((offering) => (
                <li key={offering.title} className="border-t border-navy-700 py-6">
                  <h3 className="font-display text-lg font-semibold text-white">{offering.title}</h3>
                  <p className="mt-2 max-w-[54ch] text-[15px] leading-relaxed text-navy-200">{offering.description}</p>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <Section className="border-y border-navy-100 bg-white">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{copy.processEyebrow}</p>
              <h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-navy-950">{copy.processTitle}</h2>
            </div>
            <Link to="/about#process" className="group inline-flex items-center gap-1 text-sm font-semibold text-gold-700 hover:text-gold-800">
              {copy.processLink}
              <ArrowRight aria-hidden="true" className={arrow} />
            </Link>
          </div>
          <ProcessSteps compact className="mt-10" />
        </Container>
      </Section>

      {service.faqs ? (
        <Section className="border-b border-navy-200">
          <Container className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <h2 className="section-heading lg:col-span-4">{copy.faqTitle}</h2>
            <Accordion items={service.faqs.map((item, index) => ({ id: `faq-${index}`, ...item }))} className="lg:col-span-8" />
          </Container>
        </Section>
      ) : null}

      <Section>
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-navy-950">{copy.related}</h2>
            <Link to="/services" className="group inline-flex items-center gap-1 text-sm font-semibold text-gold-700 hover:text-gold-800">
              {copy.viewAll}
              <ArrowRight aria-hidden="true" className={arrow} />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((item) => {
              const RelatedIcon = item.icon
              return (
                <Link key={item.id} to={`/services/${item.id}`} className="card card-hover group flex h-full flex-col p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gold-50 text-gold-700">
                    <RelatedIcon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-navy-950">{item.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal-500">{item.shortDescription}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold-700">
                    {copy.learnMore}
                    <ArrowRight aria-hidden="true" className={arrow} />
                  </span>
                </Link>
              )
            })}
          </div>
        </Container>
      </Section>

      <CtaBand
        title={copy.ctaTitle(service.title)}
        description={copy.ctaDescription}
        secondaryLabel={copy.ctaSecondary}
        secondaryTo="/portfolio"
      />
    </>
  )
}
