import { processOrder } from '@/data/home'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'

/**
 * The six-step process. The markers retrace the logo: loose grey points that
 * become gold, then navy, squares as the work takes shape.
 */
const markers = [
  'rounded-full bg-navy-300 lg:translate-y-16',
  'rounded-full bg-navy-400 lg:translate-y-[3.2rem]',
  'rounded-full bg-navy-600 lg:translate-y-[2.4rem]',
  'bg-gold-400 lg:translate-y-[1.6rem]',
  'bg-gold-500 lg:translate-y-[0.8rem]',
  'bg-navy-950',
]

export function ProcessSteps({ className, compact = false }: { className?: string; compact?: boolean }) {
  const { t } = useI18n()
  return (
    <ol className={cn('grid sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-6 lg:gap-x-6', className)}>
      {processOrder.map((id, index) => {
        const step = t.home.process.steps[id]
        return (
          <li key={id} className="grid grid-cols-[1.5rem_1fr] gap-x-4 border-t border-navy-200 py-5 sm:block sm:border-t-0 sm:py-6 lg:py-0">
            <div className="pt-1 sm:pt-0 lg:flex lg:h-20 lg:items-start">
              <span aria-hidden="true" className={cn('block h-4 w-4', markers[index])} />
            </div>
            <div className="sm:mt-4 sm:border-t sm:border-navy-950 sm:pt-4 lg:mt-3">
              <h3 className="font-display text-lg font-semibold leading-snug text-navy-950">{step.title}</h3>
              {compact ? null : <p className="mt-2 text-[15px] leading-relaxed text-charcoal-600">{step.description}</p>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
