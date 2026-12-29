import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Arcs } from '@/components/worlds/Arcs'
import { Container } from '@/components/ui/Section'
import { useI18n } from '@/i18n'

interface CtaBandProps {
  title?: string
  description?: string
  primaryLabel?: string
  primaryTo?: string
  /** Optional external (mailto:) action — used when a page has no route target. */
  primaryHref?: string
  secondaryLabel?: string
  secondaryTo?: string
  secondaryHref?: string
}

export function CtaBand({
  title = 'Have a product to build or a process to fix?',
  description = 'Tell us what you are working on. We will respond with honest scoping questions, realistic options, and a clear next step.',
  primaryLabel,
  primaryTo = '/contact',
  primaryHref,
  secondaryLabel,
  secondaryTo = '/services',
  secondaryHref,
}: CtaBandProps) {
  const { t } = useI18n()
  primaryLabel ??= t.common.startProject
  secondaryLabel ??= t.nav.allServices
  return (
    <section className="relative isolate overflow-hidden bg-gold-500 py-12 md:py-16">
      <Arcs onGold className="-top-40 start-[38%] -z-10 w-[38rem] opacity-35" />
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-navy-950 sm:text-4xl">{title}</h2>
            <p className="mt-3 text-base leading-relaxed text-navy-950">{description}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {primaryHref ? (
              <Button href={primaryHref} variant="ink" className="group">
                {primaryLabel}
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
              </Button>
            ) : (
              <Button to={primaryTo} variant="ink" className="group">
                {primaryLabel}
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
              </Button>
            )}
            {secondaryHref ? (
              <Button href={secondaryHref} variant="ghost-light" className="border border-navy-950 !text-navy-950 hover:!bg-gold-400">
                {secondaryLabel}
              </Button>
            ) : (
              <Button to={secondaryTo} variant="ghost-light" className="border border-navy-950 !text-navy-950 hover:!bg-gold-400">
                {secondaryLabel}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
