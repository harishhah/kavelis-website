import { cn } from '@/lib/utils'
import { Stage } from '@/components/worlds/Stage'

const bodies = [
  { r: 140, size: 14, seconds: 70, round: true, fill: '#B4BAC5' },
  { r: 215, size: 18, seconds: 110, round: false, fill: '#C58D3E' },
  { r: 292, size: 12, seconds: 170, round: false, fill: '#FFFFFF' },
]

/** Quiet orbit lines for page headers and closing bands. Leave `bodies` off where text sits on top. */
export function Arcs({ className, onGold = false, bodies: withBodies = false }: { className?: string; onGold?: boolean; bodies?: boolean }) {
  const tone = onGold ? '#111629' : '#8D95A2'
  return (
    <Stage className={cn('!absolute', className)}>
      <svg viewBox="0 0 600 600" className="layer turn-slow loop">
        <g fill="none" stroke={tone}>
          <circle cx="300" cy="300" r="140" opacity=".6" />
          <circle cx="300" cy="300" r="215" strokeDasharray="10 7" opacity=".5" />
          <circle cx="300" cy="300" r="292" strokeWidth="6" strokeDasharray="1 11.2" opacity=".5" />
        </g>
      </svg>
      {(withBodies ? bodies : []).map(({ r, size, seconds, round, fill }) => (
        <svg key={r} viewBox="0 0 600 600" className="layer turn-slow loop" style={{ animationDuration: `${seconds}s` }}>
          <rect x={300 - size / 2} y={300 - r - size / 2} width={size} height={size} rx={round ? size / 2 : 0} fill={onGold ? tone : fill} />
        </svg>
      ))}
    </Stage>
  )
}
