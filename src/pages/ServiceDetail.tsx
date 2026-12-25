import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { useI18n } from '@/i18n'
import { useServices } from '@/i18n/data/services'
import { pillars, serviceProjects, type ServiceId } from '@/data/home'
import { useProjects } from '@/i18n/data/work'
import { homeCopy } from '@/i18n/pages/home'
import { usePageCopy } from '@/i18n/localize'
import { miscCopy } from '@/i18n/pages/misc'
import { useSeo } from '@/hooks/useSeo'
import { Button } from '@/components/ui/Button'
import { Container, Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { ProcessSteps } from '@/components/ui/ProcessSteps'
import { CtaBand } from '@/components/ui/CtaBand'
import { ProjectCard } from '@/components/ui/ProjectCard'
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
  const { t } = useI18n()
  const copy = usePageCopy(miscCopy).service
  const home = usePageCopy(homeCopy).practices
  const allProjects = useProjects()
  const services = useServices()
  const service = services.find((item) => item.id === serviceId)

  useSeo({
    title: service ? service.title : copy.notFound,
    description: service?.shortDescription,
    path: `/services/${serviceId ?? ''}`,
    noindex: !service,
    jsonLd: service
      ? {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.shortDescription,
          url: `https://kavelis.llc/services/${service.id}`,
          provider: { '@type': 'Organization', name: 'Kavelis Solutions', url: 'https://kavelis.llc/' },
        }
      : undefined,
  })

  if (!service) return <NotFound />

  const category = pillars.find((pillar) => pillar.main === service.id)
  const problem = category ? t.home.whatWeDo.pillars[category.id] : undefined
  const projects = (serviceProjects[service.id as ServiceId] ?? []).flatMap((id) => allProjects.find((project) => project.id === id) ?? [])

  const related = services.filter((item) => item.id !== service.id).slice(0, 3)

  return (
    <>
      <section className="border-b border-navy-200 bg-ivory">
        <Container className="section-tight">
          <Reveal>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal-500 transition-colors hover:text-gold-700"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
              {copy.all}
            </Link>
            <div className="mt-6 flex items-start gap-5">
              <div className="max-w-3xl">
                <p className="eyebrow">{copy.eyebrow}</p>
                <h1 className="mt-4 text-4xl font-semibold leading-[1.06] tracking-[-0.025em] text-navy-950 sm:text-5xl">{service.title}</h1>
                <p className="lead mt-5">{service.description}</p>
              </div>
            </div>
            <Button to="/contact" className="group mt-8">
              {t.common.startProject}
              <ArrowRight aria-hidden="true" className={arrow} />
            </Button>
            {problem ? (
              <dl className="mt-10 grid gap-x-12 gap-y-6 border-t border-navy-300 pt-6 text-[17px] leading-relaxed sm:grid-cols-2">
                <div>
                  <dt className="font-semibold text-navy-950">{home.solves}</dt>
                  <dd className="mt-1 max-w-[48ch] text-charcoal-700">{problem.solves}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-navy-950">{copy.who}</dt>
                  <dd className="mt-1 max-w-[48ch] text-charcoal-700">{problem.who}</dd>
                </div>
              </dl>
            ) : null}
          </Reveal>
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
