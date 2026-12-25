import { useI18n } from '@/i18n'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

/** Every direct contact route as one plain list: email, phones, WhatsApp. */
export function ContactLines({ onDark = false }: { onDark?: boolean }) {
  const { t } = useI18n()
  const phoneLabels = { uae: t.footer.uae, ksa: t.footer.ksa }
  const strong = cn('link-underline font-semibold', onDark ? 'text-white' : 'text-navy-950')
  const row = cn('flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t py-3.5', onDark ? 'border-navy-700' : 'border-navy-200')
  const label = cn('text-sm', onDark ? 'text-navy-300' : 'text-charcoal-600')
  return (
    <ul>
      <li className={row}>
        <a href={`mailto:${siteConfig.businessEmail}`} className={cn(strong, 'text-lg')}>{siteConfig.businessEmail}</a>
      </li>
      {siteConfig.phones.map((phone) => (
        <li key={phone.id} className={row}>
          <a href={`tel:${phone.tel}`} dir="ltr" className={strong}>{phone.display}</a>
          <span className={label}>{phoneLabels[phone.id]}</span>
        </li>
      ))}
      {siteConfig.whatsapps.map((wa) => (
        <li key={wa.id} className={row}>
          <a href={wa.url} target="_blank" rel="noopener noreferrer" dir="ltr" className={strong}>{wa.display}</a>
          <span className={cn(label, 'inline-flex items-center gap-2')}>
            <WhatsAppIcon className={cn('h-4 w-4', onDark ? 'fill-[#25D366]' : 'fill-[#128C4B]')} />
            WhatsApp
          </span>
        </li>
      ))}
    </ul>
  )
}
