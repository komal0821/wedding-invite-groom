/* Rajwada motifs: royal sun crest, fort-palace skyline, terrace parapet, fort gate façade */

const merlons = (x0: number, x1: number, y: number, w = 8, gap = 5, h = 7) => {
  let d = ''
  for (let x = x0; x + w <= x1; x += w + gap) d += `M${x} ${y}v${-h * 0.55}q${w / 2} ${-h * 0.9} ${w} 0v${h * 0.55}z`
  return d
}

/** Suryavanshi sun crest with crossed talwars and the couple's initials (centred at 0,0, radius ≈ 56) */
export function CrestMark({ initials }: { initials: string }) {
  const blade = 'M-46 44C-24 24 4 0 30 -30c6-7 10-13 12-20-5 4-9 9-14 13L-42 40z'
  return (
    <g className="crest">
      <g fill="#dcc59a">
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d={`M-3 -36L0 ${i % 2 ? -50 : -58}L3 -36z`} transform={`rotate(${i * 15})`} opacity={i % 2 ? 0.7 : 1} />
        ))}
      </g>
      {/* crossed talwars */}
      {[1, -1].map((sx) => (
        <g key={sx} transform={`scale(${sx} 1)`}>
          <path d={blade} fill="#f3e9d2" stroke="#8a6a35" strokeWidth=".8" />
          <path d="M-52 38l12 12M-50 48l-6 6" stroke="#b8955a" strokeWidth="3" strokeLinecap="round" />
          <circle cx="-57" cy="55" r="3" fill="#b8955a" />
        </g>
      ))}
      <circle r="33" fill="url(#crestShield)" stroke="#dcc59a" strokeWidth="2.5" />
      <circle r="28" fill="none" stroke="#b8955a" strokeWidth=".8" strokeDasharray="2 2.5" />
      <text x="-10" y="8" textAnchor="middle" className="crest-letter">
        {initials[0]}
      </text>
      <path d="M0 -14v26" stroke="#b8955a" strokeWidth=".8" />
      <text x="11" y="9" textAnchor="middle" className="crest-letter">
        {initials[1]}
      </text>
    </g>
  )
}

export const CrestDefs = () => (
  <defs>
    <radialGradient id="crestShield" cx=".4" cy=".35" r=".75">
      <stop offset="0" stopColor="#6a2534" />
      <stop offset="1" stopColor="#2a0b13" />
    </radialGradient>
  </defs>
)

export function Crest({ initials, className = '' }: { initials: string; className?: string }) {
  return (
    <svg viewBox="-64 -64 128 128" className={className} aria-hidden>
      <CrestDefs />
      <CrestMark initials={initials} />
    </svg>
  )
}

/** Hill fort with bastions, ramparts and a palace crowned by chhatris (ground at y=260) */
export function FortArt() {
  const chhatri = (x: number, y: number, r: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x - r} y={y} width={r * 2} height={r * 1.1} fill="url(#fortG)" />
      <path d={`M${x - r - 2} ${y}h${r * 2 + 4}`} stroke="#dcc59a" strokeWidth="1.2" />
      <path d={`M${x - r} ${y}a${r} ${r * 0.95} 0 0 1 ${r * 2} 0z`} fill="url(#fortG)" />
      <path d={`M${x} ${y - r * 0.95}v-5`} stroke="#dcc59a" strokeWidth="1.2" />
      <circle cx={x} cy={y - r * 0.95 - 6} r="1.6" fill="#dcc59a" />
      <path d={`M${x - r * 0.55} ${y + r * 1.1}v${-r * 0.6}a${r * 0.35} ${r * 0.35} 0 0 1 ${r * 0.7} 0v${r * 0.6}z`} fill="#f0dcae" opacity=".55" />
      <path d={`M${x + r * 0.05} ${y + r * 1.1}v${-r * 0.6}a${r * 0.3} ${r * 0.3} 0 0 1 ${r * 0.5} 0v${r * 0.6}z`} fill="#f0dcae" opacity=".35" />
    </g>
  )
  /** jharokha: small balcony with a curved bangaldar roof */
  const jharokha = (x: number, y: number) => (
    <g key={`j${x}-${y}`}>
      <path d={`M${x - 8} ${y}q8 -9 16 0z`} fill="#dcc59a" opacity=".85" />
      <rect x={x - 6} y={y} width="12" height="9" fill="#f0dcae" opacity=".7" />
      <path d={`M${x - 7} ${y + 9}h14l-2 3h-10z`} fill="#dcc59a" opacity=".85" />
    </g>
  )
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet" aria-hidden>
      <defs>
        <linearGradient id="fortG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a5560" />
          <stop offset=".55" stopColor="#5e2a36" />
          <stop offset="1" stopColor="#3f1a24" />
        </linearGradient>
        <linearGradient id="hillG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a1d2a" />
          <stop offset="1" stopColor="#2a1018" />
        </linearGradient>
      </defs>

      {/* hill */}
      <path d="M0 260V214c40-18 80-30 130-34s100-10 140-4 90 18 130 34v50z" fill="url(#hillG)" />

      {/* rampart wall + bastions */}
      <g fill="url(#fortG)" stroke="#dcc59a" strokeOpacity=".45" strokeWidth=".8">
        <path d="M14 222l24-30h324l24 30z" />
        {[34, 112, 288, 366].map((x) => (
          <path key={x} d={`M${x - 15} 222v-46q15-6 30 0v46z`} />
        ))}
      </g>
      <path d={merlons(36, 364, 192, 7, 4, 7)} fill="#5e2a36" />
      {[34, 112, 288, 366].map((x) => (
        <path key={x} d={merlons(x - 15, x + 16, 176, 6, 3, 6)} fill="#6a3440" />
      ))}

      {/* palace */}
      <g fill="url(#fortG)" stroke="#dcc59a" strokeOpacity=".5" strokeWidth=".8">
        <rect x="132" y="112" width="136" height="80" />
        <rect x="150" y="74" width="100" height="38" />
        <rect x="174" y="48" width="52" height="26" />
        <rect x="56" y="140" width="56" height="52" />
        <rect x="288" y="140" width="56" height="52" />
      </g>
      <path d={merlons(132, 268, 112, 6, 4, 6) + merlons(150, 250, 74, 6, 4, 6)} fill="#6a3440" />

      {/* windows + jharokhas */}
      <g fill="#f0dcae" opacity=".7">
        {[144, 164, 184, 206, 226, 246].map((x) => (
          <path key={x} d={`M${x} 186v-14a5 5 0 0 1 10 0v14z`} />
        ))}
        {[66, 86, 298, 318].map((x) => (
          <path key={x} d={`M${x} 186v-12a4 4 0 0 1 8 0v12z`} opacity=".8" />
        ))}
      </g>
      {[160, 200, 240].map((x) => jharokha(x, 128))}
      {[176, 224].map((x) => jharokha(x, 90))}
      {jharokha(200, 56)}

      {/* chhatris */}
      {chhatri(200, 34, 13)}
      {chhatri(158, 62, 8)}
      {chhatri(242, 62, 8)}
      {chhatri(138, 100, 7)}
      {chhatri(262, 100, 7)}
      {chhatri(84, 128, 9)}
      {chhatri(316, 128, 9)}

      {/* kesariya flag */}
      <path d="M200 14V-2" stroke="#dcc59a" strokeWidth="1.2" />
      <path className="flag" d="M200 -2c6 2 12-2 18 1l-4 5 4 5c-6-3-12 1-18-1z" fill="#c8792f" />
    </svg>
  )
}

function Lantern() {
  return (
    <svg viewBox="-30 0 60 90" className="lantern" aria-hidden>
      <defs>
        <radialGradient id="lampGlow">
          <stop offset="0" stopColor="#f3d98f" stopOpacity=".75" />
          <stop offset="1" stopColor="#f3d98f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cy="40" r="28" fill="url(#lampGlow)" className="lamp-glow" />
      <path d="M0 90V58" stroke="#b8955a" strokeWidth="2" />
      <path d="M-8 58h16l-3-18h-10z" fill="#f0d48a" stroke="#8a6a35" />
      <path d="M-9 40h18l-9-9z" fill="#b8955a" />
      <circle cy="28" r="2" fill="#b8955a" />
    </svg>
  )
}

/** Foreground palace-terrace parapet: kangura crest, jaali panels, two lanterns (tiles to any width) */
export function Parapet() {
  return (
    <div className="parapet" aria-hidden>
      <Lantern />
      <Lantern />
      <div className="parapet-merlons" />
      <div className="parapet-wall" />
    </div>
  )
}

/**
 * Fort gate (pol) façade around the doors. The doorway is a hole, so the doors
 * and the light behind them show through. viewBox matches the gate stage:
 * doorway = x 50–410, y 100–660.
 */
export function GateFacade({ initials }: { initials: string }) {
  const hole =
    'M50 660V272C50 200 113 156 176 133c22.5-8 40.5-18 54-33 13.5 15 31.5 25 54 33 63 23 126 67 126 139v388z'
  return (
    <svg viewBox="0 0 460 660" preserveAspectRatio="none" className="gate-facade" aria-hidden>
      <defs>
        <linearGradient id="stoneG" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3a1520" />
          <stop offset=".5" stopColor="#5a2533" />
          <stop offset="1" stopColor="#3a1520" />
        </linearGradient>
      </defs>
      <CrestDefs />
      <path d={`M0 660V20h460v640z${hole}`} fill="url(#stoneG)" fillRule="evenodd" />
      <path d={merlons(0, 460, 20, 16, 7, 18)} fill="#4a1d2a" />
      <path d="M0 20h460" stroke="#b8955a" strokeWidth="2" />
      {/* carved arch frame */}
      <path d={hole} fill="none" stroke="#dcc59a" strokeWidth="3" />
      <path
        d="M36 660V268C36 188 104 140 170 116c25-9 46-20 60-36 14 16 35 27 60 36 66 24 134 72 134 152v392"
        fill="none"
        stroke="#b8955a"
        strokeWidth="1.2"
        opacity=".7"
      />
      {/* side niches with lamps */}
      {[18, 442].map((x) => (
        <g key={x}>
          <path d={`M${x - 9} 420v-40a9 9 0 0 1 18 0v40z`} fill="#2a0b13" stroke="#b8955a" strokeWidth=".8" />
          <circle cx={x} cy="406" r="3.5" fill="#f0d48a" className="niche-flame" />
        </g>
      ))}
      <g transform="translate(230 58) scale(.78)">
        <CrestMark initials={initials} />
      </g>
    </svg>
  )
}
