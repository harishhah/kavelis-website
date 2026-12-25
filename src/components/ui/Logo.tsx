import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'

/** The Kavelis mark: two loose points stepping up into two squares. */
export function LogoMark({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <svg viewBox="0 0 290 230" aria-hidden="true" className={className}>
      <circle cx="30" cy="200" r="30" fill="#8D95A2" />
      <circle cx="100" cy="140" r="30" fill={onDark ? '#B4BAC5' : '#5B6473'} />
      <rect x="150" y="70" width="60" height="60" fill="#C58D3E" />
      <rect x="230" y="0" width="60" height="60" fill={onDark ? '#FFFFFF' : '#111629'} />
    </svg>
  )
}

interface LogoProps {
  className?: string
  /** Light lettering for navy surfaces. */
  onDark?: boolean
}

export function Logo({ className, onDark = false }: LogoProps) {
  const { t } = useI18n()
  return (
    <Link
      to="/"
      dir="ltr"
      aria-label={t.nav.homeLabel}
      className={cn('inline-flex shrink-0 items-center gap-3', onDark ? 'text-white' : 'text-navy-950', className)}
    >
      <LogoMark onDark={onDark} className="h-8 w-auto" />
      <span aria-hidden="true" className="wordmark block h-[18px]" style={{ '--wm-ratio': '381 / 78' } as CSSProperties} />
    </Link>
  )
}
