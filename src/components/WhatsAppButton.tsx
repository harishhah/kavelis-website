import { useI18n } from '@/i18n'
import { siteConfig } from '@/lib/site'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

/** Floating WhatsApp link with a short message already written. */
export function WhatsAppButton() {
  const { t } = useI18n()
  return (
    <a
      href={`${siteConfig.whatsapps[0].url}?text=${encodeURIComponent(t.common.whatsappMessage)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.common.whatsappChat}
      className="fixed bottom-4 end-4 z-raised flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] shadow-lift transition-transform hover:scale-105 sm:bottom-6 sm:end-6 sm:h-14 sm:w-14"
    >
      <WhatsAppIcon className="h-6 w-6 fill-navy-950 sm:h-7 sm:w-7" />
    </a>
  )
}
