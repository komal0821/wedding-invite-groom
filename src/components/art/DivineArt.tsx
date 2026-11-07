/**
 * Opening scene: Lord Shiva's hand holding a golden trishul reaches in from the left, the
 * bride's mehndi hand from the right; they almost touch and a soft divine light blooms.
 *
 * Both hands are drawn around their own origin so Gate.tsx can slide them in with x only.
 * viewBox 0 0 300 400. Shiva grips the trishul at GRIP, the light blooms at MEET.
 */
import { useMemo } from 'react'
import { REDUCED } from '../../lib/motion'

export const GRIP = [112, 250]
export const MEET = [143, 245]
const BRIDE_AT = [218, 250]

const SHIVA = { skin: '#8b7355', line: '#66523b', shade: '#7a6449' }
const BRIDE = { skin: '#e2b089', line: '#b9855f', shade: '#d39d75' }
const HENNA = '#3e2723'
const GOLD = '#d4af37'

type P = [number, number]
const add = (a: P, b: P, k = 1): P => [a[0] + b[0] * k, a[1] + b[1] * k]
const f = (p: P) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`

/** A tapered finger from `base` pointing `deg` (180 = left), with a rounded tip */
function fingerPath(base: P, deg: number, len: number, w: number, tip = w * 0.84) {
  const a = (deg * Math.PI) / 180
  const d: P = [Math.cos(a), Math.sin(a)]
  const n: P = [-d[1], d[0]]
  const t = add(base, d, len - tip / 2)
  const p1 = add(base, n, w / 2)
  const p2 = add(t, n, tip / 2)
  const p3 = add(t, n, -tip / 2)
  const p4 = add(base, n, -w / 2)
  return `M${f(p1)}L${f(p2)}C${f(add(p2, d, tip * 0.68))} ${f(add(p3, d, tip * 0.68))} ${f(p3)}L${f(p4)}Z`
}
const along = (base: P, deg: number, k: number): P => {
  const a = (deg * Math.PI) / 180
  return add(base, [Math.cos(a), Math.sin(a)], k)
}
/** A short line across a finger at distance k from its base */
function across(base: P, deg: number, k: number, half: number) {
  const a = (deg * Math.PI) / 180
  const c = along(base, deg, k)
  const n: P = [-Math.sin(a), Math.cos(a)]
  return `M${f(add(c, n, half))}L${f(add(c, n, -half))}`
}

// ── Shiva ─────────────────────────────────────────────────────

function Trishul() {
  return (
    <g>
      <circle className="trishul-glow" cx="0" cy="-205" r="62" fill="url(#trishulGlow)" />
      {/* shaft */}
      <rect x="-3.6" y="-176" width="7.2" height="314" rx="3" fill="url(#goldRod)" />
      <path d="M-3.6 136l3.6 14 3.6-14z" fill="url(#goldRod)" />
      {/* damru tied below the head */}
      <g transform="translate(0 -132)">
        <path d="M-12 -11h24l-9 11 9 11h-24l9-11z" fill="#8a3a2a" stroke={GOLD} strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M-3 0h6" stroke={GOLD} strokeWidth="2" />
        <path d="M12 -2c10 4 12 14 6 24M-12 2c-8 6-8 16-2 22" stroke="#a3242a" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <circle cx="18" cy="23" r="2.2" fill={GOLD} />
        <circle cx="-14" cy="25" r="2.2" fill={GOLD} />
      </g>
      {/* three prongs */}
      <g fill="url(#goldHead)" stroke="#9a7a2a" strokeWidth=".8" strokeLinejoin="round">
        <path d="M0 -238C8 -222 9 -204 4.5 -180H-4.5C-9 -204 -8 -222 0 -238z" />
        <path d="M-4 -176C-30 -176 -42 -196 -34 -230C-33 -206 -22 -194 -4 -190z" />
        <path d="M4 -176C30 -176 42 -196 34 -230C33 -206 22 -194 4 -190z" />
        <ellipse cx="0" cy="-174" rx="10" ry="5" />
        <circle cx="0" cy="-165" r="4.2" />
      </g>
      <path d="M0 -232v46" stroke="#fff6d0" strokeWidth="1.2" opacity=".6" />
    </g>
  )
}

function ShivaHand() {
  const beads = Array.from({ length: 9 }, (_, j) => {
    const y = -27 + j * 8
    const x = -54 + Math.sin((j / 8) * Math.PI) * 3
    return (
      <g key={j}>
        <circle cx={x} cy={y} r="4.3" fill="#6b3d22" stroke="#3e2214" strokeWidth=".7" />
        <circle cx={x - 1.3} cy={y - 1.3} r="1.2" fill="#c08a5a" opacity=".7" />
      </g>
    )
  })
  return (
    <g>
      <Trishul />
      <g stroke={SHIVA.line} strokeWidth=".9" strokeLinejoin="round">
        {/* forearm, fading out towards the edge of the screen */}
        <path
          mask="url(#fadeShiva)"
          d="M-42 -26C-90 -30 -200 -40 -330 -42V52C-200 50 -90 42 -42 37Z"
          fill={SHIVA.skin}
        />
        <path mask="url(#fadeShiva)" d="M-60 30C-120 36 -220 44 -330 46" stroke={SHIVA.shade} strokeWidth="5" fill="none" opacity=".6" />
        {/* tripundra of sacred ash with a kumkum dot */}
        <g mask="url(#fadeShiva)" stroke="#f4efe4" strokeWidth="2.6" strokeLinecap="round" opacity=".9">
          <path d="M-168 -10C-140 -12 -112 -12 -96 -10M-170 0C-140 -2 -112 -2 -94 0M-168 10C-140 8 -112 8 -96 10" fill="none" />
        </g>
        <circle cx="-132" cy="0" r="3.1" fill="#a3242a" stroke="none" />
        {/* back of the fist */}
        <path d="M-48 -30C-34 -38 -18 -36 -12 -30L-12 36C-22 44 -38 42 -48 35C-52 14 -52 -10 -48 -30Z" fill={SHIVA.skin} />
        {beads}
        {/* four fingers curled round the shaft */}
        <rect x="-18" y="-30" width="44" height="14.5" rx="7.2" fill={SHIVA.skin} />
        <rect x="-18" y="-15.5" width="45" height="14.5" rx="7.2" fill={SHIVA.skin} />
        <rect x="-18" y="-1" width="42" height="13.5" rx="6.8" fill={SHIVA.skin} />
        <rect x="-18" y="12.5" width="36" height="12" rx="6" fill={SHIVA.skin} />
        <path d="M20 -26q3 3.5 0 7M21 -11.5q3 3.5 0 7M18 3q3 3.5 0 7M13 16q3 3 0 6" fill="none" opacity=".7" />
        {/* thumb over the index finger */}
        <path d="M-40 -34C-26 -42 2 -42 14 -36C18 -33 17 -27 12 -26C0 -26 -20 -24 -36 -21Z" fill={SHIVA.skin} />
        <path d="M6 -35q4 3 2 7" fill="none" opacity=".7" />
      </g>
    </g>
  )
}

// ── Bride ─────────────────────────────────────────────────────

const FINGERS: { base: P; deg: number; len: number; w: number }[] = [
  { base: [-2, -17], deg: 186, len: 58, w: 12.4 }, // index
  { base: [-4, -3], deg: 180, len: 66, w: 12.8 }, // middle
  { base: [-4, 11], deg: 174, len: 59, w: 12.2 }, // ring
  { base: [0, 24], deg: 166, len: 45, w: 10.6 }, // little
]
const THUMB = { base: [40, -22] as P, deg: 222, len: 46, w: 14 }

function Mandala({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx} ${cy})`} stroke={HENNA} fill="none" strokeWidth=".9">
      <circle r="13.5" />
      <circle r="9" />
      <circle r="3.2" fill={HENNA} stroke="none" />
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 30})`}>
          <path d="M0 -13.5C3 -16.5 3 -20 0 -23C-3 -20 -3 -16.5 0 -13.5Z" />
          <circle cy="-6" r=".9" fill={HENNA} stroke="none" />
          <circle cy="-25.5" r=".9" fill={HENNA} stroke="none" transform="rotate(15)" />
        </g>
      ))}
    </g>
  )
}

function BrideHand() {
  const all = [...FINGERS, THUMB]
  const bangles = Array.from({ length: 11 }, (_, i) => {
    const x = 68 + i * 5.4
    const gold = i === 0 || i === 10 || i % 3 === 2
    return (
      <g key={i}>
        <ellipse cx={x} cy="3" rx="3.2" ry={34 + i * 0.4} fill={gold ? GOLD : '#a3192d'} stroke={gold ? '#9a7a2a' : '#6e0f1d'} strokeWidth=".8" />
        <path d={`M${x - 1} ${-28 - i * 0.4}v62`} stroke={gold ? '#fff2c2' : '#e05a6a'} strokeWidth=".9" opacity=".55" />
        {gold && Array.from({ length: 6 }, (_, k) => <circle key={k} cx={x} cy={-22 + k * 10} r="1.2" fill="#fbeec8" />)}
      </g>
    )
  })
  return (
    <g>
      <g mask="url(#fadeBride)">
        <path d="M54 -25C100 -28 200 -32 330 -34V44C200 42 100 38 54 31Z" fill={BRIDE.skin} stroke={BRIDE.line} strokeWidth=".9" />
        {bangles}
      </g>
      <g stroke={BRIDE.line} strokeWidth=".9" strokeLinejoin="round" fill={BRIDE.skin}>
        {all.map((g, i) => (
          <path key={i} d={fingerPath(g.base, g.deg, g.len, g.w)} />
        ))}
        <path d="M-6 -24C10 -31 40 -30 62 -25L62 31C40 37 10 35 -4 29C-11 10 -11 -10 -6 -24Z" fill="url(#bridePalm)" />
      </g>
      {/* mehndi */}
      <g stroke={HENNA} fill="none" strokeWidth=".85" strokeLinecap="round">
        {all.map((g, i) => (
          <g key={i}>
            <path d={fingerPath(along(g.base, g.deg, g.len - 13), g.deg, 13, g.w * 0.86)} fill={HENNA} stroke="none" opacity=".9" />
            <path d={across(g.base, g.deg, g.len * 0.62, g.w * 0.42)} />
            <path d={across(g.base, g.deg, g.len * 0.66, g.w * 0.42)} />
            {[0.32, 0.44].map((k) => (
              <circle key={k} {...cxy(along(g.base, g.deg, g.len * k))} r=".95" fill={HENNA} stroke="none" />
            ))}
          </g>
        ))}
        <Mandala cx={26} cy={3} />
        <path d="M-4 -18q4 4 0 8q-4 4 0 8q4 4 0 8q-4 4 0 8q4 4 0 8" />
        {[-20, -12, -4, 4, 12, 20].map((y) => (
          <circle key={y} cx={55} cy={y + 3} r="1.1" fill={HENNA} stroke="none" />
        ))}
        <path d="M60 -22v50M64 -23v52" />
        <path d="M60 -16l4 3-4 3M60 -4l4 3-4 3M60 8l4 3-4 3M60 20l4 3-4 3" />
      </g>
    </g>
  )
}
const cxy = (p: P) => ({ cx: +p[0].toFixed(1), cy: +p[1].toFixed(1) })

// ── Backdrop ──────────────────────────────────────────────────

function BigMandala() {
  const ring = (r: number, n: number, len: number, w: number, key: string) =>
    Array.from({ length: n }, (_, i) => (
      <path
        key={`${key}${i}`}
        transform={`rotate(${(360 / n) * i})`}
        d={`M0 ${-r}C${w} ${-r - len * 0.35} ${w} ${-r - len * 0.75} 0 ${-r - len}C${-w} ${-r - len * 0.75} ${-w} ${-r - len * 0.35} 0 ${-r}Z`}
      />
    ))
  return (
    <g className="big-mandala" transform={`translate(${MEET[0]} ${MEET[1]})`} fill="none" stroke={GOLD} strokeWidth=".8">
      <g className="big-mandala-spin">
        <circle r="30" />
        <circle r="34" strokeDasharray="1 4" />
        {ring(36, 16, 26, 8, 'a')}
        <circle r="66" />
        {ring(68, 24, 22, 6, 'b')}
        <circle r="94" strokeDasharray="2 5" />
        {ring(96, 32, 30, 7, 'c')}
        <circle r="130" />
        <circle r="136" strokeDasharray="1 6" />
        {ring(138, 48, 14, 4, 'd')}
      </g>
    </g>
  )
}

function Motes() {
  const motes = useMemo(
    () =>
      Array.from({ length: 22 }, () => ({
        x: 20 + Math.random() * 260,
        y: 90 + Math.random() * 290,
        r: 0.8 + Math.random() * 1.8,
        dx: (Math.random() - 0.5) * 30,
        delay: (Math.random() * 6).toFixed(2),
        dur: (4 + Math.random() * 4).toFixed(2),
      })),
    [],
  )
  if (REDUCED) return null
  return (
    <g fill="#e8c766">
      {motes.map((m, i) => (
        <circle
          key={i}
          className="mote"
          cx={m.x}
          cy={m.y}
          r={m.r}
          style={{ ['--dx' as string]: `${m.dx}px`, animationDelay: `${m.delay}s`, animationDuration: `${m.dur}s` }}
        />
      ))}
    </g>
  )
}

export function DivineUnion() {
  return (
    <svg className="divine" viewBox="0 0 300 400" aria-hidden>
      <defs>
        <linearGradient id="goldRod" x1="0" x2="1">
          <stop offset="0" stopColor="#8a6a25" />
          <stop offset=".45" stopColor="#f6e6a6" />
          <stop offset="1" stopColor="#a8862e" />
        </linearGradient>
        <linearGradient id="goldHead" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8eab0" />
          <stop offset=".5" stopColor={GOLD} />
          <stop offset="1" stopColor="#9a7a2a" />
        </linearGradient>
        <radialGradient id="trishulGlow">
          <stop offset="0" stopColor="#fff3c4" stopOpacity=".95" />
          <stop offset=".5" stopColor="#f0d48a" stopOpacity=".35" />
          <stop offset="1" stopColor="#f0d48a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="unionLight">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".25" stopColor="#fff6da" stopOpacity=".95" />
          <stop offset=".6" stopColor="#f3d98e" stopOpacity=".35" />
          <stop offset="1" stopColor="#f3d98e" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="bridePalm" cx=".45" cy=".5" r=".6">
          <stop offset="0" stopColor="#efc4a0" />
          <stop offset="1" stopColor={BRIDE.skin} />
        </radialGradient>
        <linearGradient id="fadeShivaG" gradientUnits="userSpaceOnUse" x1="-300" x2="-150">
          <stop offset="0" stopColor="#000" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
        <mask id="fadeShiva" maskUnits="userSpaceOnUse" x="-400" y="-300" width="500" height="600">
          <rect x="-400" y="-300" width="500" height="600" fill="url(#fadeShivaG)" />
        </mask>
        <linearGradient id="fadeBrideG" gradientUnits="userSpaceOnUse" x1="140" x2="290">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id="fadeBride" maskUnits="userSpaceOnUse" x="0" y="-300" width="400" height="600">
          <rect x="0" y="-300" width="400" height="600" fill="url(#fadeBrideG)" />
        </mask>
      </defs>

      <BigMandala />
      <Motes />

      <g transform={`translate(${GRIP[0]} ${GRIP[1]})`}>
        <g className="hand-shiva">
          <ShivaHand />
        </g>
      </g>
      <g transform={`translate(${BRIDE_AT[0]} ${BRIDE_AT[1]})`}>
        <g className="hand-bride">
          <BrideHand />
        </g>
      </g>

      <g transform={`translate(${MEET[0]} ${MEET[1]})`}>
        <circle className="union-glow" r="26" fill="url(#unionLight)" />
        <g className="union-burst">
          <circle r="46" fill="url(#unionLight)" />
          <g stroke="#f3d98e" strokeWidth="1.2" strokeLinecap="round">
            {Array.from({ length: 16 }, (_, i) => (
              <path key={i} transform={`rotate(${i * 22.5})`} d={i % 2 ? 'M0 -30v-14' : 'M0 -26v-30'} />
            ))}
          </g>
        </g>
      </g>
    </svg>
  )
}
