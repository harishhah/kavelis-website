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
    <div className={cn('relative', className)}>
    {/* The flight path through the markers, drawn as it scrolls into view. */}
    <svg aria-hidden="true" viewBox="0 0 600 80" preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-20 w-full lg:block rtl:-scale-x-100">
      <path className="trajectory" pathLength={1} d="M4 72C40 70 70 66 106 59S170 54 208 46S270 42 310 34S375 30 412 21S480 12 514 8" fill="none" stroke="#C58D3E" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
    <ol className={cn('relative grid sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-6 lg:gap-x-6')}>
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
    </div>
  )
}
