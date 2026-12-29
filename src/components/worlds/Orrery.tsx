import { useEffect, useRef } from 'react'
import { usePageCopy } from '@/i18n/localize'
import { worldsCopy } from '@/i18n/pages/worlds'
import { Orbiting, Stage, vars } from '@/components/worlds/Stage'

const limb = <path d="M50 2A48 48 0 0 1 50 98A62 62 0 0 0 50 2" fill="#0B0F1E" opacity=".45" />

/** Each planet's surface is drawn from what its module keeps track of. */
const planets = [
  { id: 'sales', r: 165, size: 50, angle: 205, seconds: 70, sends: 0, art: <><circle cx="50" cy="50" r="48" fill="#C58D3E" /><path d="M22 72V52M36 82V42M50 88V30M64 82V46M78 72V24" stroke="#111629" strokeWidth="6" opacity=".55" /></> },
  { id: 'finance', r: 165, size: 44, angle: 25, seconds: 70, sends: 2.5, art: <><circle cx="50" cy="50" r="48" fill="#E7E9ED" /><path d="M8 34H92M3 50H97M8 66H92M19 82H81M19 18H81" stroke="#5B6473" strokeWidth="4" opacity=".6" /></> },
  { id: 'projects', r: 228, size: 58, angle: 300, seconds: 110, sends: 1.2, art: <><circle cx="50" cy="50" r="48" fill="#6E7788" /><path d="M14 32H48M30 48H72M46 64H88M22 80H58" stroke="#F5EBDD" strokeWidth="7" /></> },
  { id: 'inventory', r: 228, size: 52, angle: 120, seconds: 110, sends: 3.4, art: <><circle cx="50" cy="50" r="48" fill="#AA742D" /><path d="M10 28H90M3 50H97M10 72H90M36 28V50M64 28V50M24 50V72M50 50V72M76 50V72M40 5V28M44 72V96" stroke="#111629" strokeWidth="4" opacity=".55" /></> },
  { id: 'procurement', r: 290, size: 46, angle: 165, seconds: 160, sends: 4.2, art: <><circle cx="50" cy="50" r="48" fill="#414A5C" stroke="#B4BAC5" strokeWidth="3" /><path d="M14 62C34 20 66 80 86 38" fill="none" stroke="#DFC08A" strokeWidth="5" strokeDasharray="9 7" /></> },
  { id: 'people', r: 290, size: 54, angle: 345, seconds: 160, sends: 0.6, art: <><circle cx="50" cy="50" r="48" fill="#B4BAC5" />{[[34, 30], [62, 28], [24, 54], [50, 52], [76, 52], [38, 76], [64, 76]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="7" fill="#2A3148" />)}</> },
] as const

const faces = [
  ['rotateY(0deg)', '#D0A05C'],
  ['rotateY(90deg)', '#AA742D'],
  ['rotateY(180deg)', '#D0A05C'],
  ['rotateY(270deg)', '#AA742D'],
  ['rotateX(90deg)', '#EDD9BC'],
  ['rotateX(-90deg)', '#8C5E22'],
] as const

/** The hero: HydroSeal ERP's six modules in orbit around one shared record. */
export function Orrery({ className }: { className?: string }) {
  const { modules } = usePageCopy(worldsCopy)
  const tilt = useRef<HTMLDivElement>(null)

  // A mouse leans the whole system slightly. One frame loop, only while it is still catching up.
  useEffect(() => {
    const node = tilt.current
    if (!node || document.documentElement.hasAttribute('data-lite')) return
    if (!window.matchMedia('(hover: hover) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)').matches) return
    let frame = 0
    const now = { x: 0, y: 0 }
    const goal = { x: 0, y: 0 }
    const step = () => {
      now.x += (goal.x - now.x) * 0.07
      now.y += (goal.y - now.y) * 0.07
      node.style.transform = `rotateX(${now.y.toFixed(2)}deg) rotateY(${now.x.toFixed(2)}deg)`
      frame = Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) > 0.02 ? requestAnimationFrame(step) : 0
    }
    const onMove = (event: PointerEvent) => {
      if (window.scrollY > window.innerHeight) return
      goal.x = (event.clientX / window.innerWidth - 0.5) * 14
      goal.y = (0.5 - event.clientY / window.innerHeight) * 10
      frame ||= requestAnimationFrame(step)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <Stage className={className}>
      <div className="space" style={vars({ '--tilt': '64deg' })}>
        <div ref={tilt} className="space-tilt">
          <div className="plane">
            {[165, 228, 290].map((r) => <div key={r} className="orbit" style={vars({ '--r': r })} />)}
            {planets.map(({ id, art, ...orbit }) => (
              <Orbiting key={id} label={modules[id]} {...orbit}>
                {art}
                {limb}
              </Orbiting>
            ))}
          </div>
          <div className="cube loop">
            {faces.map(([face, colour]) => <i key={face} style={vars({ '--f': face, '--c': colour })} />)}
          </div>
        </div>
      </div>
    </Stage>
  )
}
