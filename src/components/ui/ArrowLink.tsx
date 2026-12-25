import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ArrowLinkProps {
  children: string
  to?: string
  /** External address; opens in a new tab. */
  href?: string
  onDark?: boolean
  /** Fuller accessible name when the same words link to several places. Must start with the visible text. */
  label?: string
  className?: string
}

export function ArrowLink({ children, to, href, onDark = false, label, className }: ArrowLinkProps) {
  const classes = cn(
    'group inline-flex items-center gap-2 border-b pb-1 text-[15px] font-semibold transition-colors',
    onDark
      ? 'border-gold-500 text-white hover:text-gold-300'
      : 'border-gold-500 text-navy-950 hover:text-gold-700',
    className,
  )
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={classes}>
        {children}
        <ArrowUpRight aria-hidden="true" className="h-4 w-4 rtl:-scale-x-100" />
      </a>
    )
  }
  return (
    <Link to={to ?? '/'} aria-label={label} className={classes}>
      {children}
      <ArrowRight
        aria-hidden="true"
        className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
      />
    </Link>
  )
}
