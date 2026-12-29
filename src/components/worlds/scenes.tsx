import type { ReactNode } from 'react'
import type { WorldId } from '@/data/worlds'
import { usePageCopy } from '@/i18n/localize'
import { worldsCopy } from '@/i18n/pages/worlds'
import { Orbiting, Stage, vars } from '@/components/worlds/Stage'

/*
 * One drawing per world, on a 600 × 600 grid. Each is a working diagram of its
 * subject. Circles are loose or outside things, gold squares are work in
 * progress: the same language as the Kavelis logo.
 */

const line = '#8D95A2'
const gold = '#DFC08A'

const Layer = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <svg viewBox="0 0 600 600" className={`layer ${className}`}>{children}</svg>
)

/** Degree ring from a star chart. */
const Chart = ({ r = 285 }: { r?: number }) => (
  <Layer className="turn-slow loop">
    <circle cx="300" cy="300" r={r} fill="none" stroke={line} strokeWidth="7" strokeDasharray="1 11.4" opacity=".55" />
    <circle cx="300" cy="300" r={r - 9} fill="none" stroke={line} strokeWidth="1" opacity=".3" />
    <path d={`M${300 + r - 16} 300h26M${300 - r - 10} 300h26M300 ${300 - r - 10}v26M300 ${300 + r - 16}v26`} stroke={gold} />
  </Layer>
)

/** Small repeatable generator, so server and browser draw the same thing. */
function sequence(seed: number) {
  let value = seed
  return () => (value = (value * 16807) % 2147483647) / 2147483647
}

const point = (cx: number, cy: number, r: number, degrees: number) => {
  const a = (degrees * Math.PI) / 180
  return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`
}

/* ——— Software: a planet cut open to its layers. Its continents are code. ——— */
const next = sequence(11)
const code = Array.from({ length: 19 }, (_, row) => {
  const indent = [0, 1, 2, 2, 1, 2, 3, 3, 2, 1][row % 10] ?? 0
  let x = 62 + indent * 22
  return Array.from({ length: 3 }, () => {
    const width = Math.round(18 + next() * 62)
    const bar = { x, y: 108 + row * 21, width, accent: next() < 0.14 }
    x += width + 9
    return bar
  })
}).flat()
const strata = [
  [200, '#E7E9ED'],
  [156, '#8D95A2'],
  [112, '#AA742D'],
  [62, '#EDD9BC'],
] as const

function Software({ labels }: { labels: string[] }) {
  return (
    <>
      <Chart />
      <Layer>
        <clipPath id="planet"><circle cx="230" cy="300" r="200" /></clipPath>
        <circle cx="230" cy="300" r="200" fill="#232B47" />
        <g clipPath="url(#planet)">
          {code.map(({ accent, ...bar }) => <rect key={`${bar.x}-${bar.y}`} {...bar} height="9" fill={accent ? '#C58D3E' : '#4A5574'} />)}
          <circle cx="170" cy="230" r="292" fill="none" stroke="#0B0F1E" strokeWidth="110" opacity=".45" />
        </g>
        {strata.map(([r, fill]) => (
          <path key={r} d={`M230 300L${point(230, 300, r, -47)}A${r} ${r} 0 0 1 ${point(230, 300, r, 47)}Z`} fill={fill} stroke="#111629" strokeWidth="4" />
        ))}
      </Layer>
      <Layer className="near">
        <path d="M262 300H575" stroke="#111629" strokeWidth="2" strokeDasharray="4 6" />
        <path d="M430 300H575" stroke={gold} strokeWidth="2" strokeDasharray="4 6" />
        <g fill="none" stroke={gold} strokeWidth="1.2"><path d="M368 188L440 165H470" /><path d="M356 246L440 228H470" /><path d="M312 330L440 372H470" /><path d="M262 318L430 435H470" /></g>
        {[[368, 188], [356, 246], [312, 330], [262, 318]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill="#111629" stroke={gold} strokeWidth="1.5" />)}
        {[171, 234, 378, 441].map((y, index) => <text key={y} x="478" y={y}>{labels[index]}</text>)}
      </Layer>
      <div className="layer near"><i className="packet request loop" style={vars({ '--x0': 575, '--y0': 300, '--d': '7s' })} /></div>
    </>
  )
}

/* ——— AI: passages placed by meaning; a question finds its nearest neighbours. ——— */
const scatter = sequence(5)
const passages = [[215, 215, 62], [395, 250, 66], [255, 395, 60], [300, 300, 200]].flatMap(([cx = 0, cy = 0, spread = 0]) =>
  Array.from({ length: 19 }, () => {
    const angle = scatter() * 360
    const [x, y] = point(cx, cy, Math.sqrt(scatter()) * spread, angle).split(' ').map(Number)
    return { x: x ?? 0, y: y ?? 0, r: Number((2 + scatter() * 3.4).toFixed(1)) }
  }),
)
const question = { x: 372, y: 262 }
const distance = (p: { x: number; y: number }) => Math.hypot(p.x - question.x, p.y - question.y)
const nearest = [...passages].filter((p) => distance(p) > 16).sort((a, b) => distance(a) - distance(b)).slice(0, 5)
const reach = Math.ceil(distance(nearest[4] ?? question)) + 9

function Ai({ labels }: { labels: string[] }) {
  return (
    <>
      <Layer className="turn-slow loop">
        <g fill="none" stroke={line} opacity=".4">
          <circle cx="300" cy="300" r="232" />
          {[80, 160, 214].map((rx) => <ellipse key={rx} cx="300" cy="300" rx={rx} ry="232" />)}
          {[-150, -80, 0, 80, 150].map((y) => <path key={y} d={`M${(300 - Math.sqrt(232 ** 2 - y ** 2)).toFixed(1)} ${300 + y}h${(2 * Math.sqrt(232 ** 2 - y ** 2)).toFixed(1)}`} />)}
        </g>
      </Layer>
      <Layer>
        {passages.map((p) => <circle key={`${p.x}-${p.y}`} cx={p.x} cy={p.y} r={p.r} fill={nearest.includes(p) ? gold : '#B4BAC5'} opacity={nearest.includes(p) ? 1 : 0.35 + p.r / 12} />)}
        <circle className="search loop" cx={question.x} cy={question.y} r={reach} fill="rgb(223 192 138 / .1)" stroke={gold} strokeWidth="1.5" strokeDasharray="5 5" />
        <g className="found loop" stroke={gold} strokeWidth="1.6">{nearest.map((p) => <path key={`${p.x}${p.y}`} d={`M${question.x} ${question.y}L${p.x} ${p.y}`} />)}</g>
        <rect x={question.x - 9} y={question.y - 9} width="18" height="18" fill="#fff" />
      </Layer>
      <Layer className="near">
        <path d={`M${question.x + 9} ${question.y - 9}L450 110H470`} fill="none" stroke="#fff" strokeWidth="1.2" />
        <text x="478" y="116">{labels[0]}</text>
        <path d={`M${question.x - reach + 4} ${question.y - 12}L170 120H150`} fill="none" stroke={gold} strokeWidth="1.2" />
        <text x="142" y="126" textAnchor="end">{labels[1]}</text>
        <path d={`M${question.x + 14} ${question.y + reach}L430 420`} stroke={gold} strokeWidth="1.2" />
        <rect x="335" y="420" width="250" height="128" fill="#171D31" stroke={gold} strokeWidth="1.5" />
        <text x="355" y="450">{labels[2]}</text>
        {[[355, 150], [355, 176], [355, 108]].map(([x = 0, width = 0], row) => (
          <g key={width}>
            <rect x={x} y={470 + row * 22} width={width - 22} height="7" fill={line} />
            <rect x={x + width - 14} y={469 + row * 22} width="9" height="9" fill={gold} />
          </g>
        ))}
      </Layer>
    </>
  )
}

/* ——— SaaS: one core; every tenant orbits inside its own walls. ——— */
const tenants = [
  [0, '#E7E9ED'], [51, '#C58D3E'], [103, '#8D95A2'], [154, '#EDD9BC'], [206, '#6E7788'], [257, '#D0A05C'], [309, '#B4BAC5'],
] as const

function Saas({ labels }: { labels: string[] }) {
  return (
    <>
      <Chart />
      <div className="space" style={vars({ '--tilt': '62deg' })}>
        <div className="space-tilt">
          <div className="plane">
            <div className="orbit" style={vars({ '--r': 240 })} />
            <div className="orbit release loop" style={vars({ '--r': 240 })} />
            {tenants.map(([angle, fill]) => (
              <Orbiting key={angle} r={240} size={76} angle={angle} seconds={90}>
                <rect x="6" y="6" width="88" height="88" fill="rgb(17 22 41 / .72)" stroke={gold} strokeWidth="2" strokeDasharray="9 6" />
                <circle cx="50" cy="50" r="27" fill={fill} />
                <path d="M50 23A27 27 0 0 1 50 77A36 36 0 0 0 50 23" fill="#0B0F1E" opacity=".45" />
                <path d="M30 41H64M27 50H60M30 59H64" stroke="#111629" strokeWidth="3" opacity=".5" />
              </Orbiting>
            ))}
          </div>
          <Layer>
            <circle cx="300" cy="300" r="74" fill="#C58D3E" />
            <path d="M232 270H368M226 300H374M232 330H368" stroke="#111629" strokeWidth="3" opacity=".45" />
            <path d="M300 226A74 74 0 0 1 300 374A96 96 0 0 0 300 226" fill="#0B0F1E" opacity=".35" />
          </Layer>
        </div>
      </div>
      <Layer className="near">
        <g fill="none" stroke={gold} strokeWidth="1.2"><path d="M300 226V120" /><path d="M300 480V500" /></g>
        <text x="300" y="106" textAnchor="middle">{labels[0]}</text>
        <text x="300" y="524" textAnchor="middle">{labels[1]}</text>
      </Layer>
    </>
  )
}

/* ——— Automation: a route with a decision, and a way out to a person. ——— */
function Automation({ labels }: { labels: string[] }) {
  return (
    <>
      <Layer>
        <circle cx="395" cy="200" r="150" fill="#3A3142" />
        <clipPath id="belt"><circle cx="395" cy="200" r="150" /></clipPath>
        <g clipPath="url(#belt)">
          <g fill="none" stroke="#8C5E22" strokeWidth="2">{[0, 1, 2, 3, 4, 5, 6].map((row) => <path key={row} d={`M230 ${92 + row * 36}q82 ${22 - row * 2} 165 0t165 0`} />)}</g>
          <circle cx="340" cy="140" r="236" fill="none" stroke="#0B0F1E" strokeWidth="110" opacity=".45" />
        </g>
        <ellipse cx="395" cy="200" rx="225" ry="44" transform="rotate(-14 395 200)" fill="none" stroke={gold} strokeWidth="1.5" strokeDasharray="2 7" />
      </Layer>
      <div className="floor"><i className="loop" /></div>
      <Layer className="near">
        <g fill="none" stroke={gold} strokeWidth="3"><path d="M50 380H530" /><path d="M210 380V510H370V380" strokeDasharray="7 7" stroke="#fff" /></g>
        <g fill="#111629" stroke={gold} strokeWidth="3">
          <circle cx="50" cy="380" r="15" />
          <path d="M210 354L236 380L210 406L184 380Z" />
          <rect x="354" y="364" width="32" height="32" />
          <rect x="514" y="364" width="32" height="32" fill="#C58D3E" />
          <circle cx="290" cy="510" r="19" stroke="#fff" />
        </g>
        <path d="M290 503a5 5 0 1 0-.1 0M280 519q10-15 20 0" fill="none" stroke="#fff" strokeWidth="2.5" />
        {[50, 210, 370, 530].map((x, index) => <text key={x} x={x} y="342" textAnchor="middle">{labels[index]}</text>)}
        <text x="290" y="556" textAnchor="middle">{labels[4]}</text>
      </Layer>
      <div className="layer near">
        <i className="packet straight loop" style={vars({ '--x0': 122, '--y0': 380 })} />
        <i className="packet detour loop" style={vars({ '--x0': 210, '--y0': 446 })} />
      </div>
    </>
  )
}

/* ——— Data: a star schema, drawn as the constellation it is named after. ——— */
const dimensions = [[112, 128], [492, 112], [508, 462], [104, 474]] as const
const bars = [46, 78, 64, 110, 92, 148, 126, 178, 160, 206, 188, 226]

function Data({ labels }: { labels: string[] }) {
  return (
    <>
      <Chart />
      <Layer>
        <clipPath id="facts"><circle cx="300" cy="300" r="122" /></clipPath>
        <path d="M112 128L492 112L508 462L104 474Z" fill="none" stroke={line} strokeDasharray="2 8" opacity=".7" />
        <g stroke={gold} strokeWidth="1.5">{dimensions.map(([x, y]) => <path key={x} d={`M${x} ${y}L300 300`} />)}</g>
        <circle cx="300" cy="300" r="122" fill="#17304A" />
        <g clipPath="url(#facts)">
          {bars.map((height, index) => <rect key={height} x={180 + index * 20} y={422 - height} width="14" height={height} fill={index === 9 ? '#DFC08A' : '#4E6A86'} />)}
          <circle cx="262" cy="252" r="190" fill="none" stroke="#0B0F1E" strokeWidth="84" opacity=".42" />
        </g>
        <circle cx="300" cy="300" r="122" fill="none" stroke={gold} strokeWidth="1.5" />
      </Layer>
      <Layer className="near">
        <g fontWeight="600">
          {dimensions.map(([x, y], index) => (
            <g key={x}>
              <rect x={x - 62} y={y - 42} width="124" height="84" fill="#111629" stroke={gold} strokeWidth="1.5" />
              <rect x={x - 62} y={y - 42} width="124" height="30" fill="#C58D3E" />
              <text x={x} y={y - 21} textAnchor="middle" style={{ fill: '#111629', fontWeight: 600 }}>{labels[index]}</text>
              <path d={`M${x - 48} ${y + 4}h70M${x - 48} ${y + 16}h92M${x - 48} ${y + 28}h54`} stroke={line} strokeWidth="4" />
            </g>
          ))}
        </g>
        <rect x="246" y="432" width="108" height="30" fill="#111629" />
        <text x="300" y="453" textAnchor="middle">{labels[4]}</text>
      </Layer>
      {dimensions.map(([x, y], index) => (
        <i key={x} className="packet loop" style={vars({ '--x0': x + (300 - x) * 0.36, '--y0': y + (300 - y) * 0.36, '--x1': x + (300 - x) * 0.7, '--y1': y + (300 - y) * 0.7, '--w': `${index * 0.9}s`, '--d': '3.6s' })} />
      ))}
    </>
  )
}

/* ——— Innovation: each release climbs to a wider orbit. ——— */
function Innovation({ labels }: { labels: string[] }) {
  return (
    <>
      <Layer>
        <g fill="none" stroke={line} opacity=".75">
          <circle cx="300" cy="720" r="375" />
          <circle cx="300" cy="720" r="470" strokeDasharray="10 7" />
          <circle cx="300" cy="720" r="575" strokeDasharray="2 8" />
        </g>
        <path d="M69 425Q92 340 124 284M94 298Q104 214 171 160" fill="none" stroke={gold} strokeWidth="1.5" />
      </Layer>
      <Layer>
        <clipPath id="horizon"><rect x="-120" y="380" width="840" height="640" /></clipPath>
        <g clipPath="url(#horizon)">
          <circle cx="300" cy="720" r="300" fill="#C58D3E" />
          <circle cx="300" cy="728" r="300" fill="#2A3148" />
          <g fill="none" stroke="#4A5574">{[282, 262, 238, 210, 178].map((r) => <circle key={r} cx="300" cy={728 + (300 - r) / 3} r={r} />)}</g>
        </g>
      </Layer>
      <div className="arm loop" style={vars({ '--rest': '-14deg', '--d': '15s' })}><i style={{ ...vars({ '--r': 375, '--s': 24 }), borderRadius: '50%', background: '#B4BAC5' }} /></div>
      <div className="arm loop" style={vars({ '--rest': '6deg', '--d': '21s' })}><i style={{ ...vars({ '--r': 470, '--s': 30 }), background: '#C58D3E' }} /></div>
      <div className="arm loop" style={vars({ '--rest': '16deg', '--d': '28s' })}><i style={{ ...vars({ '--r': 575, '--s': 36 }), background: '#fff' }} /></div>
      <Layer className="near">
        {[[388, 0], [294, 1], [188, 2]].map(([y = 0, index = 0]) => <text key={y} x="300" y={y} textAnchor="middle">{labels[index]}</text>)}
      </Layer>
    </>
  )
}

const scenes: Record<WorldId, (props: { labels: string[] }) => ReactNode> = {
  software: Software,
  ai: Ai,
  saas: Saas,
  automation: Automation,
  data: Data,
  innovation: Innovation,
}

export function Scene({ id, className }: { id: WorldId; className?: string }) {
  const { labels } = usePageCopy(worldsCopy).items[id]
  const Drawing = scenes[id]
  return (
    <Stage className={className}>
      <Drawing labels={labels} />
    </Stage>
  )
}
