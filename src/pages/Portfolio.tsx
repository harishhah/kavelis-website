import { useState } from 'react'
import { useProjects, type ProjectGroup } from '@/i18n/data/work'
import { usePageCopy } from '@/i18n/localize'
import { workCopy } from '@/i18n/pages/work'
import { useSeo } from '@/hooks/useSeo'
import { CtaBand } from '@/components/ui/CtaBand'
import { PageHero } from '@/components/ui/PageHero'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { Container } from '@/components/ui/Section'
import { cn } from '@/lib/utils'

const groups = ['all', 'erp', 'web', 'data'] as const

export default function Portfolio() {
  const copy = usePageCopy(workCopy)
  const projects = useProjects()
  const [filter, setFilter] = useState<'all' | ProjectGroup>('all')
  const visible = projects.filter((project) => filter === 'all' || project.group === filter)

  useSeo({
    title: copy.seoTitle,
    description: copy.seoDescription,
    path: '/portfolio',
    breadcrumbs: [{ name: copy.eyebrow, path: '/portfolio' }],
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: projects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: project.title,
        url: `https://kavelis.llc/work/${project.id}`,
      })),
    },
  })

  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <section className="pb-20 pt-8 md:pb-28">
        <Container>
          <div role="group" aria-label={copy.filterLabel} className="flex flex-wrap gap-x-7 gap-y-1 border-b border-navy-200">
            {groups.map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
                className={cn(
                  '-mb-px border-b-2 py-3 text-[15px] font-semibold transition-colors',
                  filter === id ? 'border-gold-500 text-navy-950' : 'border-transparent text-charcoal-600 hover:text-navy-950',
                )}
              >
                {copy.filters[id]}
              </button>
            ))}
          </div>
          <p role="status" className="mt-4 text-sm text-charcoal-600">{copy.showing(visible.length)}</p>

          <div className="mt-8 grid gap-x-10 gap-y-16 md:grid-cols-2">
            {visible.map((project) => (
              <div key={project.id} id={project.id} className="scroll-mt-28">
                <ProjectCard project={project} headingLevel="h2" />
              </div>
            ))}
          </div>
          {visible.some((project) => project.group === 'data') ? <p className="mt-12 text-sm text-charcoal-600">{copy.reportsNote}</p> : null}
        </Container>
      </section>

      <CtaBand title={copy.ctaTitle} description={copy.ctaDescription} secondaryLabel={copy.ctaSecondary} secondaryTo="/services" />
    </>
  )
}
