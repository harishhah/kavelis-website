import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'

/** The four steps from first message to development, numbered because the order matters. */
export function InquirySteps({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  const { t } = useI18n()
  return (
    <ol className={cn('grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4', className)}>
      {t.contactPage.next.map((step, index) => (
        <li key={step.title} className={cn('border-t-2 pt-4', index === 0 ? 'border-gold-500' : onDark ? 'border-navy-600' : 'border-navy-300')}>
          <h3 className={cn('font-display text-lg font-semibold leading-snug', onDark ? 'text-white' : 'text-navy-950')}>
            {index + 1}. {step.title}
          </h3>
          <p className={cn('mt-1.5 text-[15px] leading-relaxed', onDark ? 'text-navy-200' : 'text-charcoal-700')}>{step.body}</p>
        </li>
      ))}
    </ol>
  )
}
