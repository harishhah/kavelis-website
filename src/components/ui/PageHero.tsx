import type { ReactNode } from 'react'
import { Arcs } from '@/components/worlds/Arcs'
import { Container } from '@/components/ui/Section'

interface PageHeroProps {
  eyebrow?: string
  title: string
  description: string
  children?: ReactNode
}

/** Inner-page header: title on the wide side, summary and actions set low on the other. */
export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="sky overflow-hidden bg-navy-950 text-white">
      <Arcs className="-end-40 -top-56 w-[34rem] opacity-60 lg:-end-24 lg:w-[44rem]" />
      <Container className="relative grid gap-x-12 gap-y-8 pb-12 pt-14 md:pb-16 md:pt-20 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          {eyebrow ? <p className="eyebrow mb-5 !text-gold-300">{eyebrow}</p> : null}
          <h1 className="text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.025em] sm:text-5xl lg:text-[3.4rem]">
            {title}
          </h1>
        </div>
        <div className="lg:col-span-5">
          <p className="max-w-[52ch] text-lg leading-relaxed text-navy-100">{description}</p>
          {children ? <div className="mt-7">{children}</div> : null}
        </div>
      </Container>
    </section>
  )
}
