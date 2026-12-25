import { Link } from 'react-router-dom'
import { useI18n } from '@/i18n'
import { useProjects } from '@/i18n/data/work'
import { homeCopy } from '@/i18n/pages/home'
import { usePageCopy } from '@/i18n/localize'
import { siteConfig } from '@/lib/site'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { Button } from '@/components/ui/Button'
import { Picture } from '@/components/ui/Picture'
import { Container } from '@/components/ui/Section'

/** Headline beside a real, live project. The screenshot runs off the page edge. */
export function Hero() {
  const { t } = useI18n()
  const copy = usePageCopy(homeCopy).hero
  const project = useProjects().find((item) => item.id === 'show-tote')

  return (
    <section className="overflow-hidden bg-ivory">
      <Container className="grid gap-x-14 gap-y-12 pb-14 pt-12 md:pt-16 lg:grid-cols-12 lg:items-center lg:py-20">
        <div className="lg:col-span-6">
          <h1 className="display-heading">{copy.title}</h1>
          <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-charcoal-700">{copy.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button to={siteConfig.startPath} className="px-6 py-3.5 text-base">{t.common.startProject}</Button>
            <ArrowLink to="/portfolio">{copy.secondary}</ArrowLink>
          </div>
          <p className="mt-9 max-w-[48ch] border-t border-navy-300 pt-5 text-[15px] leading-relaxed text-charcoal-600">{copy.audience}</p>
        </div>
        {project?.image ? (
          <figure className="lg:col-span-6 lg:w-[calc(50vw+4rem)]">
            <Link to={`/work/${project.id}`} className="block">
              <Picture
                src={project.image}
                alt={project.imageAlt ?? project.title}
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="h-auto w-full lg:h-[27rem] lg:object-cover lg:object-left rtl:lg:object-right"
              />
            </Link>
            <figcaption className="mt-4 text-[15px] text-charcoal-700">
              <span className="font-semibold text-navy-950">{project.title}</span>. {copy.caption}
            </figcaption>
          </figure>
        ) : null}
      </Container>
    </section>
  )
}
