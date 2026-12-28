import { Globe } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'

/** Links to this page in the other language. The label is always in the target language. */
export function LanguageSwitch({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  const { lang, t } = useI18n()
  const { pathname } = useLocation()
  const target = lang === 'ar' ? 'en' : 'ar'
  const path = pathname === '/404' ? '/' : pathname
  const href = target === 'en' ? path : `/ar${path === '/' ? '' : path}`

  return (
    <a
      href={href}
      hrefLang={target}
      lang={target}
      aria-label={`${t.common.switchTo} — ${t.common.switchLabel}`}
      className={cn(
        'inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-sm font-semibold transition-colors',
        onDark
          ? 'border-white/15 text-navy-100 hover:border-gold-400 hover:text-white'
          : 'border-navy-200 text-navy-900 hover:border-gold-400 hover:bg-gold-50',
        className,
      )}
    >
      <Globe aria-hidden="true" className="h-4 w-4" />
      {t.common.switchTo}
    </a>
  )
}
