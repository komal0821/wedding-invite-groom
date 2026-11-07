/* Gold ornaments: Ganesh motif, mandala, lotus, heart, portrait fallbacks */

/** Line-art Ganesh emblem. Paths use pathLength=1 so they can "draw" in. */
export function Ganesh() {
  const s = { fill: 'none', stroke: 'url(#ganeshG)', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round', pathLength: 1 } as const
  return (
    <svg viewBox="0 0 120 130" className="ganesh" aria-hidden>
      <defs>
        <linearGradient id="ganeshG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3e9d2" />
          <stop offset=".45" stopColor="#b8955a" />
          <stop offset="1" stopColor="#8a6a35" />
        </linearGradient>
      </defs>
      {/* halo */}
      <circle cx="60" cy="58" r="48" {...s} strokeWidth={1} opacity={0.6} />
      <g opacity=".5">
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d="M60 4v6" {...s} strokeWidth={1.2} transform={`rotate(${i * 15} 60 58)`} />
        ))}
      </g>
      {/* crown */}
      <path d="M44 40c2-12 8-20 16-26 8 6 14 14 16 26z" {...s} />
      <path d="M48 34h24M60 14V8" {...s} />
      <circle cx="60" cy="6" r="2" fill="#b8955a" />
      {/* ears */}
      <path d="M44 44C26 34 14 48 18 64c4 14 18 16 28 10" {...s} />
      <path d="M76 44c18-10 30 4 26 20-4 14-18 16-28 10" {...s} />
      <path d="M38 52c-8-2-12 6-10 12M82 52c8-2 12 6 10 12" {...s} strokeWidth={1.2} />
      {/* head + trunk */}
      <path d="M44 42c-2 18 2 30 10 36 2 10 0 22-6 30-4 6 0 12 6 10 6-2 6-10 2-12" {...s} />
      <path d="M76 42c2 18-2 30-10 36-2 10-2 18 2 22" {...s} />
      {/* tusk */}
      <path d="M66 80c6 2 10 6 10 12" {...s} strokeWidth={1.6} />
      {/* eyes + tilak */}
      <path d="M50 56q4-3 7 0M63 56q4-3 7 0" {...s} strokeWidth={1.6} />
      <path d="M60 42v8" {...s} stroke="#9e4a5a" strokeWidth={2.4} />
      {/* lotus seat */}
      <path d="M30 116c10-10 20-12 30-12s20 2 30 12M38 116c4-8 12-10 22-10s18 2 22 10M60 104c-6 4-8 8-8 12M60 104c6 4 8 8 8 12" {...s} strokeWidth={1.5} />
      <path d="M24 120h72" {...s} strokeWidth={1.5} />
    </svg>
  )
}

/** Slowly rotating mandala behind cards */
export function Mandala({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="-100 -100 200 200" className={`mandala ${className}`} aria-hidden>
      <g fill="none" stroke="#b8955a" strokeWidth=".8">
        <circle r="96" />
        <circle r="88" strokeDasharray="2 4" />
        <circle r="62" />
        <circle r="30" />
        {Array.from({ length: 16 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 22.5})`}>
            <path d="M0-30C10-46 10-56 0-62-10-56-10-46 0-30z" />
            <path d="M0-62c14-10 14-20 0-26-14 6-14 16 0 26z" />
            <circle cy="-92" r="2.5" />
          </g>
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} d="M0-8C6-16 6-22 0-28-6-22-6-16 0-8z" transform={`rotate(${i * 45})`} />
        ))}
      </g>
    </svg>
  )
}

/** Lotus whose petals bloom outward (each .lotus-petal rotates from 0 to its angle) */
export function Lotus() {
  const petals = [-64, -40, -18, 18, 40, 64]
  return (
    <svg viewBox="0 0 120 80" className="lotus" aria-hidden>
      <defs>
        <linearGradient id="lotusP" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6e7e2" />
          <stop offset=".6" stopColor="#c98f92" />
          <stop offset="1" stopColor="#8e4250" />
        </linearGradient>
      </defs>
      {petals.map((a) => (
        <path
          key={a}
          className="lotus-petal"
          data-angle={a}
          d="M60 70C50 56 48 38 60 18c12 20 10 38 0 52z"
          fill="url(#lotusP)"
          stroke="#b8955a"
          strokeWidth=".8"
          transform={`rotate(${a} 60 70)`}
        />
      ))}
      <path className="lotus-center" d="M60 70C48 56 46 34 60 10c14 24 12 46 0 60z" fill="url(#lotusP)" stroke="#b8955a" />
      <path d="M30 72c10 4 50 4 60 0" stroke="#b8955a" strokeWidth="1.5" fill="none" />
    </svg>
  )
}

export function HeartShape() {
  return (
    <svg viewBox="0 0 100 92" className="heart-shape" aria-hidden>
      <defs>
        <linearGradient id="heartFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a85a66" />
          <stop offset=".6" stopColor="#7a2e3e" />
          <stop offset="1" stopColor="#5a1a2a" />
        </linearGradient>
        <linearGradient id="heartEdge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3e9d2" />
          <stop offset=".5" stopColor="#b8955a" />
          <stop offset="1" stopColor="#8a6a35" />
        </linearGradient>
      </defs>
      <path
        d="M50 88C20 66 3 48 3 28 3 13 14 3 27 3c10 0 18 6 23 14C55 9 63 3 73 3c13 0 24 10 24 25 0 20-17 38-47 60z"
        fill="url(#heartFill)"
        stroke="url(#heartEdge)"
        strokeWidth="3"
      />
      <path
        d="M50 80C25 61 10 46 10 29 10 18 18 10 28 10c9 0 15 6 22 15 7-9 13-15 22-15 10 0 18 8 18 19 0 17-15 32-40 51z"
        fill="none"
        stroke="#dcc59a"
        strokeWidth=".8"
        strokeDasharray="2 3"
        opacity=".8"
      />
    </svg>
  )
}
