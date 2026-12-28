import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { serviceGroups } from '@/data/home'
import { useI18n } from '@/i18n'
import { useProjects } from '@/i18n/data/work'
import { homeCopy } from '@/i18n/pages/home'
import { usePageCopy } from '@/i18n/localize'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { Button } from '@/components/ui/Button'
import { Picture } from '@/components/ui/Picture'
import { Container } from '@/components/ui/Section'

/** Headline beside a real, live project, with the three practice areas along the bottom. */
export function Hero() {
  const { t } = useI18n()
  const copy = usePageCopy(homeCopy).hero
  const project = useProjects().find((item) => item.id === 'show-tote')

  return (
    <section className="overflow-hidden bg-navy-950 text-white">
      <Container className="grid gap-x-14 gap-y-12 pb-14 pt-12 md:pt-16 lg:grid-cols-12 lg:items-center lg:py-20">
        <div className="lg:col-span-6">
          <h1 className="display-heading !text-white">{copy.title}</h1>
          <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-navy-100">{copy.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button to="/book-consultation" className="px-6 py-3.5 text-base">{t.common.bookConsultation}</Button>
            <ArrowLink to="/portfolio" onDark>{copy.secondary}</ArrowLink>
          </div>
          <p className="mt-9 max-w-[50ch] text-[15px] leading-relaxed text-navy-300">{copy.audience}</p>
        </div>
        {project?.image ? (
          <figure className="lg:col-span-6">
            <Link to={`/work/${project.id}`} className="block">
              <Picture
                src={project.image}
                alt={project.imageAlt ?? project.title}
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 100vw"
                className="h-auto w-full"
              />
            </Link>
            <figcaption className="mt-4 max-w-[60ch] text-[15px] text-navy-200">
              <span className="font-semibold text-white">{project.title}</span>. {copy.caption}
            </figcaption>
          </figure>
        ) : null}
      </Container>
      <div className="border-t border-navy-700">
        <Container>
          <ul className="grid md:grid-cols-3">
            {serviceGroups.map(({ id }) => (
              <li key={id} className="border-b border-navy-700 last:border-b-0 md:border-b-0 md:border-e md:first:-ms-7 md:last:border-e-0">
                <Link to={`/services#${id}`} className="group flex h-full items-start justify-between gap-5 py-6 md:px-7 md:py-8">
                  <span>
                    <span className="block font-display text-xl font-semibold group-hover:text-gold-300">{t.serviceGroups[id].title}</span>
                    <span className="mt-1.5 block text-[15px] leading-relaxed text-navy-200">{t.serviceGroups[id].intro}</span>
                  </span>
                  <ArrowRight aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-gold-400 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  )
}
