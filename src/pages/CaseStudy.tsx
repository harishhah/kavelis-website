import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { imageSizes } from '@/data/images'
import { useProjects } from '@/i18n/data/work'
import { usePageCopy } from '@/i18n/localize'
import { workCopy } from '@/i18n/pages/work'
import { useSeo } from '@/hooks/useSeo'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { CtaBand } from '@/components/ui/CtaBand'
import { Picture } from '@/components/ui/Picture'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { Container, Section } from '@/components/ui/Section'
import NotFound from '@/pages/NotFound'

const h2 = 'text-2xl font-semibold leading-tight tracking-[-0.015em] text-navy-950 sm:text-3xl'

export default function CaseStudy() {
  const { caseStudyId } = useParams<{ caseStudyId: string }>()
  const copy = usePageCopy(workCopy)
  const projects = useProjects()
  const project = projects.find((item) => item.id === caseStudyId)

  useSeo({
    title: project ? project.title.split(' — ')[0]! + (project.liveUrl ? `: ${copy.storeSuffix}` : project.group === 'erp' ? `: ${project.category}` : '') : copy.notFound,
    description: project?.summary,
    path: `/work/${caseStudyId ?? ''}`,
    image: project?.image,
    type: 'article',
    noindex: !project,
    breadcrumbs: project ? [{ name: copy.eyebrow, path: '/portfolio' }, { name: project.title, path: `/work/${project.id}` }] : undefined,
  })

  if (!project) return <NotFound />

  // Same kind of work first, then the rest.
  const related = projects
    .filter((item) => item.id !== project.id)
    .sort((a, b) => Number(b.group === project.group) - Number(a.group === project.group))
    .slice(0, 2)

  return (
    <>
      <section className="border-b border-navy-200 bg-ivory">
        <Container className="pb-12 pt-10 md:pb-16 md:pt-14">
          <Link to="/portfolio" className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal-600 hover:text-gold-700">
            <ArrowLeft aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
            {copy.all}
          </Link>
          <div className="mt-8 grid gap-x-12 gap-y-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="text-4xl font-semibold leading-[1.06] tracking-[-0.025em] text-navy-950 sm:text-5xl lg:text-6xl">{project.title}</h1>
              <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-charcoal-700">{project.overview}</p>
            </div>
            <dl className="lg:col-span-4">
              <div className="border-t border-navy-300 py-3.5">
                <dt className="text-sm text-charcoal-600">{copy.type}</dt>
                <dd className="font-semibold text-navy-950">{project.category}</dd>
                <dd className="text-sm text-charcoal-600">{project.label}</dd>
              </div>
              {project.technologies.length > 0 ? (
                <div className="border-t border-navy-300 py-3.5">
                  <dt className="text-sm text-charcoal-600">{copy.technologies}</dt>
                  <dd className="font-semibold text-navy-950">{project.technologies.join(', ')}</dd>
                </div>
              ) : null}
              {project.liveUrl && project.liveLabel ? (
                <div className="border-t border-navy-300 py-3.5">
                  <dt className="text-sm text-charcoal-600">{copy.live}</dt>
                  <dd className="mt-1"><ArrowLink href={project.liveUrl}>{project.liveLabel}</ArrowLink></dd>
                </div>
              ) : null}
            </dl>
          </div>
        </Container>
      </section>

      {project.image ? (
        <section className="bg-white pt-12 md:pt-16">
          <Container>
            {/* Never wider than the capture itself, so the interface stays sharp. */}
            <figure style={{ maxWidth: imageSizes[project.image]?.width }}>
              <Picture
                src={project.image}
                alt={project.imageAlt ?? copy.screenshotAlt(project.title)}
                loading="eager"
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="h-auto w-full border border-navy-200"
              />
              <figcaption className="mt-3 text-sm text-charcoal-600">
                {project.liveUrl ? copy.screenshotCaption(project.title) : copy.figureCaption}
              </figcaption>
            </figure>
          </Container>
        </section>
      ) : null}

      <Section className="bg-white">
        <Container className="grid gap-x-14 gap-y-12 lg:grid-cols-2">
          <div>
            <h2 className={h2}>{copy.problem}</h2>
            <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-charcoal-700">{project.challenge}</p>
          </div>
          <div>
            <h2 className={h2}>{copy.built}</h2>
            <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-charcoal-700">{project.solution}</p>
            {!project.image ? <p className="mt-4 text-sm text-charcoal-600">{copy.noScreens}</p> : null}
          </div>
        </Container>
      </Section>

      <section className="bg-navy-950 py-16 text-white md:py-20">
        <Container className="grid gap-x-14 gap-y-8 lg:grid-cols-12">
          <h2 className="text-2xl font-semibold leading-tight tracking-[-0.015em] sm:text-3xl lg:col-span-4">{copy.functionality}</h2>
          <ul className="lg:col-span-8">
            {project.features.map((feature) => (
              <li key={feature} className="border-t border-navy-700 py-4 text-[17px] leading-relaxed first:border-t-0 first:pt-0">{feature}</li>
            ))}
          </ul>
        </Container>
      </section>

      {project.highlights.length > 0 ? (
        <Section>
          <Container>
            <h2 className={h2}>{copy.highlights}</h2>
            <dl className="mt-10 grid gap-x-14 gap-y-9 md:grid-cols-2">
              {project.highlights.map((item) => (
                <div key={item.title} className="border-t border-navy-300 pt-5">
                  <dt className="font-display text-xl font-semibold text-navy-950">{item.title}</dt>
                  <dd className="mt-2 max-w-[60ch] text-base leading-relaxed text-charcoal-700">{item.description}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </Section>
      ) : null}

      {project.approach.length > 0 ? (
        <Section>
          <Container className="grid gap-x-14 gap-y-12 lg:grid-cols-2">
            <div>
              <h2 className={h2}>{copy.approach}</h2>
              <ol className="mt-6 list-decimal space-y-3 ps-5 text-base leading-relaxed text-charcoal-700 marker:font-semibold marker:text-gold-700">
                {project.approach.map((step) => <li key={step} className="ps-2">{step}</li>)}
              </ol>
            </div>
            <div>
              <h2 className={h2}>{copy.deliverables}</h2>
              <ul className="mt-6 list-[square] space-y-3 ps-5 text-base leading-relaxed text-charcoal-700 marker:text-gold-600">
                {project.deliverables.map((item) => <li key={item} className="ps-2">{item}</li>)}
              </ul>
            </div>
          </Container>
        </Section>
      ) : null}

      <Section className="border-t border-navy-200">
        <Container>
          <h2 className={h2}>{copy.more}</h2>
          <div className="mt-8 grid gap-x-10 gap-y-14 md:grid-cols-2">
            {related.map((item) => <ProjectCard key={item.id} project={item} />)}
          </div>
        </Container>
      </Section>

      <CtaBand title={copy.ctaTitle} description={copy.ctaDescription} secondaryLabel={copy.ctaSecondary} secondaryTo="/services" />
    </>
  )
}
