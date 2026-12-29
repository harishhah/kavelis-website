import { Link } from 'react-router-dom'
import type { Project } from '@/i18n/data/work'
import { usePageCopy } from '@/i18n/localize'
import { workCopy } from '@/i18n/pages/work'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { Picture } from '@/components/ui/Picture'
import { cn } from '@/lib/utils'

interface ProjectCardProps {
  project: Project
  onDark?: boolean
  headingLevel?: 'h2' | 'h3'
  sizes?: string
}

/** A published project: real screenshot (or its scope as text), technologies, and links. */
export function ProjectCard({ project, onDark = false, headingLevel: Heading = 'h3', sizes = '(min-width: 768px) 600px, 100vw' }: ProjectCardProps) {
  const copy = usePageCopy(workCopy)
  return (
    <article>
      <Link to={`/work/${project.id}`} tabIndex={-1} aria-hidden="true" className={cn('shot flex aspect-[13/6] flex-col justify-center bg-navy-950', project.image && 'overflow-hidden')}>
        {project.image ? (
          <Picture src={project.image} alt="" sizes={sizes} className="h-full w-full object-cover object-top" />
        ) : (
          <ul className="flex flex-col gap-1.5 px-6 py-5 sm:gap-2 sm:px-10">
            {project.features.slice(0, 5).map((feature) => (
              <li key={feature} className="border-b border-navy-700 pb-1.5 font-display text-base font-medium text-white last:border-b-0 sm:pb-2 sm:text-lg">{feature}</li>
            ))}
          </ul>
        )}
      </Link>
      <Heading className={cn('mt-5 font-display text-2xl font-semibold leading-tight tracking-[-0.01em]', onDark ? 'text-white' : 'text-navy-950')}>
        {project.title}
      </Heading>
      <p className={cn('mt-1.5 text-sm font-medium', onDark ? 'text-gold-300' : 'text-gold-700')}>
        {[project.category, ...project.technologies.slice(0, 2)].join(' / ')}
      </p>
      <p className={cn('mt-3 max-w-[56ch] text-base leading-relaxed', onDark ? 'text-navy-200' : 'text-charcoal-700')}>{project.summary}</p>
      <div className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
        <ArrowLink to={`/work/${project.id}`} onDark={onDark} label={`${copy.readCase}: ${project.title}`}>{copy.readCase}</ArrowLink>
        {project.liveUrl ? <ArrowLink href={project.liveUrl} onDark={onDark} label={`${copy.visitLive}: ${project.title}`}>{copy.visitLive}</ArrowLink> : null}
      </div>
    </article>
  )
}
