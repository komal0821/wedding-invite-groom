/**
 * Pichwai-style palace garden that frames the invitation in the hero:
 * blossom vines hanging from the top corners, a garden tree on the left,
 * a marble chhatri with a peacock on the right and a flower bed along the bottom.
 * Each piece is its own SVG so it can be placed and animated separately.
 */

/** Small seeded random so the foliage looks the same on every render */
function rng(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type P = [number, number]
function cubicAt(p: P[], t: number): { pt: P; deg: number } {
  const u = 1 - t
  const pt: P = [0, 1].map(
    (k) => u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k],
  ) as P
  const d = [0, 1].map(
    (k) => 3 * u * u * (p[1][k] - p[0][k]) + 6 * u * t * (p[2][k] - p[1][k]) + 3 * t * t * (p[3][k] - p[2][k]),
  )
  return { pt, deg: (Math.atan2(d[1], d[0]) * 180) / Math.PI }
}

function Blossom({ x, y, r, pink }: { x: number; y: number; r: number; pink?: boolean }) {
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse
          key={a}
          transform={`rotate(${a}) translate(0 ${-r * 0.62})`}
          rx={r * 0.46}
          ry={r * 0.62}
          fill={pink ? '#f1d0d3' : '#fbf6f2'}
          stroke={pink ? '#d9a9ae' : '#dcc9c4'}
          strokeWidth=".6"
        />
      ))}
      <circle r={r * 0.28} fill="#e2b48e" />
    </g>
  )
}

// ── Hanging vines (top-left corner; mirror it for the right) ──────

const VINES: P[][] = [
  [[0, 8], [70, 24], [104, 84], [112, 170]],
  [[0, 44], [36, 70], [52, 118], [40, 200]],
  [[24, 0], [92, 8], [160, 40], [196, 112]],
  [[112, 170], [116, 210], [104, 246], [90, 286]],
]

export function Vines() {
  const r = rng(7)
  return (
    <svg className="vines-svg" viewBox="0 0 220 300" aria-hidden>
      {VINES.map((p, i) => {
        const n = 9 + i
        return (
          <g key={i} className={`vine vine-${i}`}>
            <path
              d={`M${p[0]}C${p[1]} ${p[2]} ${p[3]}`}
              fill="none"
              stroke="#9aa58c"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {Array.from({ length: n }, (_, k) => {
              const { pt, deg } = cubicAt(p, (k + 0.6) / (n + 0.4))
              const side = k % 2 ? 1 : -1
              return (
                <ellipse
                  key={k}
                  transform={`translate(${pt[0].toFixed(1)} ${pt[1].toFixed(1)}) rotate(${(deg + side * 55).toFixed(1)}) translate(7 0)`}
                  rx="7.5"
                  ry="3.1"
                  fill={k % 3 ? '#b4bda6' : '#c9cfbb'}
                  opacity=".9"
                />
              )
            })}
            {Array.from({ length: 4 }, (_, k) => {
              const { pt } = cubicAt(p, 0.25 + k * 0.24 + r() * 0.05)
              return <Blossom key={k} x={pt[0] + (r() - 0.5) * 10} y={pt[1] + 6} r={5 + r() * 3} pink={(i + k) % 3 === 0} />
            })}
            <Blossom x={p[3][0]} y={p[3][1] + 4} r={7} pink={i % 2 === 0} />
          </g>
        )
      })}
    </svg>
  )
}

// ── Garden tree (left) ───────────────────────────────────────────

const GREENS = ['#4c6744', '#58764f', '#66865b', '#4f6e4a']

function Bush({ cx, cy, rad, seed }: { cx: number; cy: number; rad: number; seed: number }) {
  const r = rng(seed)
  const puffs = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2
    const d = rad * (0.45 + r() * 0.4)
    return { x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d * 0.8, r: rad * (0.32 + r() * 0.16) }
  })
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rad * 0.9} ry={rad * 0.74} fill={GREENS[0]} />
      {puffs.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={GREENS[i % GREENS.length]} />
      ))}
      {Array.from({ length: 22 }, (_, i) => (
        <circle key={`d${i}`} cx={cx + (r() - 0.5) * rad * 1.6} cy={cy + (r() - 0.6) * rad * 1.2} r={1.4 + r()} fill="#9bb487" opacity=".8" />
      ))}
      {Array.from({ length: 4 }, (_, i) => (
        <Blossom key={`b${i}`} x={cx + (r() - 0.5) * rad * 1.3} y={cy + (r() - 0.5) * rad} r={3.6} pink={i % 2 === 0} />
      ))}
    </g>
  )
}

export function GardenTree() {
  return (
    <svg className="tree-svg" viewBox="0 0 170 440" aria-hidden>
      <path d="M80 440C82 360 78 260 84 110h6c4 150 0 250 4 330z" fill="#6d5641" />
      <path d="M84 300c-14-10-26-12-38-24M90 210c14-10 24-12 34-22" stroke="#6d5641" strokeWidth="4" fill="none" strokeLinecap="round" />
      <Bush cx={86} cy={340} rad={60} seed={3} />
      <Bush cx={84} cy={236} rad={66} seed={11} />
      <Bush cx={88} cy={136} rad={56} seed={19} />
      <Bush cx={86} cy={58} rad={40} seed={23} />
    </svg>
  )
}

// ── Chhatri with rose garlands (right) ───────────────────────────

function Swag({ x1, x2, y, sag }: { x1: number; x2: number; y: number; sag: number }) {
  const n = 9
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const t = i / (n - 1)
        const x = x1 + (x2 - x1) * t
        const yy = y + Math.sin(t * Math.PI) * sag
        return <circle key={i} cx={x} cy={yy} r="3.4" fill={i % 3 === 1 ? '#f6eee6' : '#d77d8b'} stroke="#b45d6b" strokeWidth=".4" />
      })}
    </g>
  )
}

export function Chhatri() {
  const marble = { fill: '#f1ece4', stroke: '#c8bcaa', strokeWidth: 1 }
  return (
    <svg className="chhatri-svg" viewBox="0 0 200 380" aria-hidden>
      {/* finial and onion dome */}
      <path d="M100 8v30" stroke="#b8955a" strokeWidth="2" />
      <circle cx="100" cy="12" r="3" fill="#b8955a" />
      <ellipse cx="100" cy="36" rx="6" ry="4" fill="#b8955a" />
      <path d="M100 40C124 56 164 78 156 124H44C36 78 76 56 100 40Z" {...marble} />
      <path d="M100 42C96 70 92 100 92 124M100 42C104 70 108 100 108 124M100 42C80 66 66 96 66 124M100 42C120 66 134 96 134 124" fill="none" stroke="#d9cfbf" strokeWidth=".9" />
      <rect x="38" y="122" width="124" height="10" {...marble} />
      {/* eave */}
      <path d="M18 154H182L166 132H34Z" {...marble} />
      <path d="M24 154h152v6H24z" fill="#e4dccf" stroke="#c8bcaa" />
      <Swag x1={28} x2={72} y={160} sag={14} />
      <Swag x1={72} x2={128} y={160} sag={16} />
      <Swag x1={128} x2={172} y={160} sag={14} />
      {/* pillars and cusped arches */}
      {[34, 92, 152].map((x) => (
        <g key={x}>
          <rect x={x} y="160" width="14" height="168" {...marble} />
          <rect x={x - 3} y="160" width="20" height="8" {...marble} />
          <rect x={x - 3} y="320" width="20" height="10" {...marble} />
        </g>
      ))}
      {[48, 106].map((x) => (
        <path
          key={x}
          d={`M${x} 228c0-22 10-34 22-40c-4-6 2-12 7-12s11 6 7 12c12 6 22 18 22 40`}
          fill="none"
          stroke="#c8bcaa"
          strokeWidth="1.2"
          transform={`translate(${x === 48 ? -3 : -2} 0)`}
        />
      ))}
      <path d="M8 330h184v14H8zM0 344h200v18H0z" {...marble} />
      <path d="M0 362h200v18H0z" fill="#e2d9cb" stroke="#c8bcaa" />
    </svg>
  )
}

export function Peacock() {
  const feathers = Array.from({ length: 7 }, (_, i) => {
    const a = -8 + i * 6
    return (
      <g key={i} transform={`rotate(${a} 52 96)`}>
        <path d="M52 96C70 120 96 150 128 176" stroke="#2f6b4f" strokeWidth="2.2" fill="none" />
        <ellipse cx="128" cy="176" rx="6.5" ry="5" fill="#2f6b4f" />
        <ellipse cx="128" cy="176" rx="4" ry="3" fill="#c8a24a" />
        <ellipse cx="128.5" cy="176" rx="2.1" ry="1.7" fill="#1d3f7a" />
        <ellipse cx="96" cy="140" rx="5" ry="4" fill="#3f7d5a" />
        <ellipse cx="96" cy="140" rx="2.6" ry="2" fill="#c8a24a" />
      </g>
    )
  })
  return (
    <svg className="peacock-svg" viewBox="0 0 160 200" aria-hidden>
      <g className="peacock-tail">{feathers}</g>
      <path d="M30 86C22 114 40 134 62 128C82 122 86 98 72 84C60 72 38 70 30 86Z" fill="#1d4f8a" />
      <path d="M44 92c6 8 16 12 24 10" stroke="#3d7fb8" strokeWidth="2" fill="none" />
      <path d="M58 86l10 4-8 6M54 94l12 4-10 6" stroke="#7a5a2e" strokeWidth="1.4" fill="none" />
      <g className="peacock-head">
        <path d="M42 86C38 70 36 58 32 48C30 40 24 38 22 44" stroke="#1f6e94" strokeWidth="11" fill="none" strokeLinecap="round" />
        <circle cx="25" cy="36" r="6" fill="#1f6e94" />
        <path d="M19 36l-8 2 8 2z" fill="#c9a46a" />
        <circle cx="24" cy="34" r="1.6" fill="#fff" />
        <circle cx="24" cy="34" r=".8" fill="#111" />
        {[-10, 0, 10].map((a) => (
          <g key={a} transform={`rotate(${a} 27 30)`}>
            <path d="M27 30v-12" stroke="#1f6e94" strokeWidth="1" />
            <circle cx="27" cy="17" r="1.8" fill="#1f6e94" />
          </g>
        ))}
      </g>
      <path d="M50 124l-2 18M58 124l2 18" stroke="#9a7a4a" strokeWidth="1.6" />
    </svg>
  )
}

// ── Flower bed along the bottom ──────────────────────────────────

function Frond({ x, h, lean, color }: { x: number; h: number; lean: number; color: string }) {
  const p: P[] = [[x, 140], [x + lean * 0.2, 140 - h * 0.4], [x + lean * 0.7, 140 - h * 0.8], [x + lean, 140 - h]]
  const n = 11
  return (
    <g>
      <path d={`M${p[0]}C${p[1]} ${p[2]} ${p[3]}`} stroke={color} strokeWidth="1.6" fill="none" />
      {Array.from({ length: n }, (_, k) => {
        const t = 0.15 + (k / n) * 0.85
        const { pt, deg } = cubicAt(p, t)
        const len = 16 * (1 - t * 0.7)
        return [-1, 1].map((s) => (
          <ellipse
            key={`${k}${s}`}
            transform={`translate(${pt[0].toFixed(1)} ${pt[1].toFixed(1)}) rotate(${(deg + s * 62).toFixed(1)}) translate(${len / 2} 0)`}
            rx={len / 2}
            ry="2.2"
            fill={color}
          />
        ))
      })}
    </g>
  )
}

function Rose({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#e49aa6" stroke="#c46c7c" strokeWidth=".6" />
      <path d={`M${-r * 0.5} 0a${r * 0.5} ${r * 0.5} 0 1 1 ${r * 0.5} ${r * 0.5}a${r * 0.3} ${r * 0.3} 0 1 1 0 ${-r * 0.6}`} fill="none" stroke="#c46c7c" strokeWidth=".9" />
    </g>
  )
}

export function FlowerBed() {
  const r = rng(41)
  const fronds = Array.from({ length: 16 }, (_, i) => ({
    x: i * 26 + r() * 12,
    h: 38 + r() * 34,
    lean: (r() - 0.5) * 60,
    color: i % 2 ? '#56744d' : '#6c8a60',
  }))
  const flowers = Array.from({ length: 26 }, (_, i) => ({
    x: (i / 26) * 400 + r() * 12,
    y: 104 + r() * 30,
    rose: i % 3 !== 1,
    s: 5 + r() * 4,
  }))
  return (
    <svg className="bed-svg" viewBox="0 0 400 140" aria-hidden>
      <defs>
        <linearGradient id="bedG" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#5b7a4f" stopOpacity="0" />
          <stop offset=".5" stopColor="#4d6b45" stopOpacity=".85" />
          <stop offset="1" stopColor="#3f5a39" />
        </linearGradient>
      </defs>
      {fronds.map((f, i) => (
        <Frond key={i} {...f} />
      ))}
      <rect y="96" width="400" height="44" fill="url(#bedG)" />
      {flowers.map((f, i) =>
        f.rose ? <Rose key={i} x={f.x} y={f.y} r={f.s} /> : <Blossom key={i} x={f.x} y={f.y} r={f.s} />,
      )}
    </svg>
  )
}
