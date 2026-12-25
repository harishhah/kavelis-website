import { useProjects } from '@/i18n/data/work'
import { homeCopy } from '@/i18n/pages/home'
import { workCopy } from '@/i18n/pages/work'
import { usePageCopy } from '@/i18n/localize'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { Container } from '@/components/ui/Section'

/** HydroSeal ERP in detail, then a store and both reports. Show Tote is already in the hero. */
const shown = ['halal-world-depot', 'regional-sales-dashboard', 'inkline-apparel', 'fleet-cost-maintenance-dashboard']

export function SelectedWork() {
  const copy = usePageCopy(homeCopy).work
  const work = usePageCopy(workCopy)
  const projects = useProjects()
  const erp = projects.find((project) => project.id === 'hydroseal-erp')

  return (
    <section id="work" className="bg-navy-950 py-16 text-white md:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <h2 className="section-heading !text-white">{copy.title}</h2>
            <p className="mt-4 max-w-[60ch] text-lg text-navy-200">{copy.intro}</p>
          </div>
          <ArrowLink to="/portfolio" onDark>{copy.all}</ArrowLink>
        </div>

        {erp ? (
          <article className="mt-12 grid gap-x-14 gap-y-10 border-t border-navy-700 pt-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">{erp.title}</h3>
              <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-navy-200">{erp.summary}</p>
              <dl className="mt-8 grid gap-8 sm:grid-cols-2">
                {[
                  [work.problem, erp.challenge],
                  [work.built, erp.solution],
                ].map(([label, text]) => (
                  <div key={label}>
                    <dt className="font-semibold text-gold-300">{label}</dt>
                    <dd className="mt-2 text-[15px] leading-relaxed text-navy-200">{text}</dd>
                  </div>
                ))}
              </dl>
              <ArrowLink to={`/work/${erp.id}`} onDark className="mt-8" label={`${work.readCase}: ${erp.title}`}>{work.readCase}</ArrowLink>
            </div>
            <div className="lg:col-span-5">
              <h4 className="font-semibold text-gold-300">{work.functionality}</h4>
              <ul className="mt-3">
                {erp.features.map((feature) => (
                  <li key={feature} className="border-b border-navy-700 py-3 font-display text-lg font-medium leading-snug">{feature}</li>
                ))}
              </ul>
            </div>
          </article>
        ) : null}

        <div className="mt-16 grid gap-x-10 gap-y-16 border-t border-navy-700 pt-14 md:grid-cols-2">
          {shown.map((id) => {
            const project = projects.find((item) => item.id === id)
            return project ? <ProjectCard key={id} project={project} onDark /> : null
          })}
        </div>
        <p className="mt-12 text-sm text-navy-300">{work.reportsNote}</p>
      </Container>
    </section>
  )
}
