import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** CSS custom properties for scene elements. */
export const vars = (values: Record<`--${string}`, string | number>) => values as CSSProperties

/** Decorative drawing area. Its loops run only while it is on screen. */
export function Stage({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => node.toggleAttribute('data-live', Boolean(entry?.isIntersecting)))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={ref} aria-hidden="true" className={cn('stage pointer-events-none select-none', className)}>
      {children}
    </div>
  )
}

interface OrbitingProps {
  /** Orbit radius, body size, and starting angle, on the stage's 600-unit grid. */
  r: number
  size: number
  angle: number
  seconds: number
  label?: string
  /** Seconds before a record leaves this body for the core. Omit for no traffic. */
  sends?: number
  children: ReactNode
}

/** One body on a tilted orbit, always facing the reader. */
export function Orbiting({ r, size, angle, seconds, label, sends, children }: OrbitingProps) {
  return (
    <div className="spin loop" style={vars({ '--d': `${seconds}s` })}>
      <div className="body" style={vars({ '--a': `${angle}deg`, '--r': r })}>
        {sends === undefined ? null : (
          <div className="tether">
            <i className="loop" style={vars({ '--w': `${sends}s` })} />
          </div>
        )}
        <div className="facing loop" style={vars({ '--s': size })}>
          <svg viewBox="0 0 100 100">{children}</svg>
          {label ? <span>{label}</span> : null}
        </div>
      </div>
    </div>
  )
}
