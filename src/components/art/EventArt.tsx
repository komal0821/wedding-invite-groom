import type { EventTheme } from '../../data/wedding'

/** Gold vine with a brass haldi bowl (urli) in the centre */
function HaldiDeco() {
  const leaf = (x: number, y: number, r: number) => (
    <path key={`${x}-${y}`} d="M0 0c4-6 12-6 14 0-4 6-12 6-14 0z" fill="#8a9a5b" opacity=".75" transform={`translate(${x} ${y}) rotate(${r})`} />
  )
  return (
    <svg viewBox="0 0 320 90" preserveAspectRatio="xMidYMin slice" aria-hidden>
      <g fill="none" stroke="#a8844a" strokeWidth="1.2">
        <path d="M0 22c40 18 80-14 120 6s20 18 40 18 0-2 40-18 80 12 120-6" />
        <path d="M0 30c40 14 80-10 120 4" opacity=".5" />
        <path d="M320 30c-40 14-80-10-120 4" opacity=".5" />
      </g>
      {[
        [30, 24, -20],
        [70, 30, 10],
        [104, 20, -30],
        [216, 20, 210],
        [250, 30, 170],
        [290, 24, 200],
      ].map(([x, y, r]) => leaf(x, y, r))}
      {[50, 88, 232, 270].map((x, i) => (
        <g key={x} className="sway" style={{ animationDelay: `${-i * 0.4}s` }}>
          <path d={`M${x} ${26 + (i % 2) * 2}v14`} stroke="#a8844a" strokeWidth=".8" />
          <circle cx={x} cy={44 + (i % 2) * 2} r="3.2" fill="#e8cd86" stroke="#a8844a" strokeWidth=".6" />
        </g>
      ))}
      {/* urli bowl with turmeric */}
      <g transform="translate(160 54)">
        <ellipse cy="-6" rx="22" ry="5" fill="#e8b84a" />
        <path d="M-28-6h56c-4 14-16 20-28 20s-24-6-28-20z" fill="#b8955a" stroke="#8a6a35" />
        <path d="M-20 4c12 4 28 4 40 0" fill="none" stroke="#f3e9d2" strokeWidth="1" opacity=".7" />
        <circle cx="-8" cy="-9" r="3" fill="#f3e9d2" />
        <circle cx="6" cy="-10" r="2.4" fill="#f3e9d2" />
      </g>
    </svg>
  )
}

function SangeetDeco() {
  const note = 'M0 0v-22l14-4v20M0 0a5 4 -20 1 1 -1 -1M14 -6a5 4 -20 1 1 -1 -1'
  return (
    <svg viewBox="0 0 320 90" preserveAspectRatio="xMidYMin slice" aria-hidden>
      <g fill="none" stroke="#f6e7e2" strokeWidth="1" opacity=".5">
        <path d="M0 40h320M0 46h320M0 52h320M0 58h320M0 64h320" />
      </g>
      {[
        [40, 60],
        [96, 48],
        [150, 66],
        [214, 44],
        [270, 58],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="float-note" style={{ animationDelay: `${-i * 0.5}s` }}>
            {i % 2 ? (
              <path d={note} fill="none" stroke="#dcc59a" strokeWidth="2.2" strokeLinecap="round" />
            ) : (
              <>
                <path d="M0 0v-26q8 4 12 12" fill="none" stroke="#e3c1c1" strokeWidth="2.2" strokeLinecap="round" />
                <ellipse cx="-4" cy="0" rx="5.5" ry="4" fill="#e3c1c1" transform="rotate(-20 -4 0)" />
              </>
            )}
          </g>
        </g>
      ))}
      {/* dholak */}
      <g transform="translate(160 22)">
        <rect x="-22" y="-10" width="44" height="20" rx="10" fill="#9e4a5a" stroke="#dcc59a" />
        <path d="M-16-9l8 18M-6-10l8 20M4-10l8 20" stroke="#dcc59a" strokeWidth="1" />
      </g>
    </svg>
  )
}

function WeddingDeco() {
  return (
    <svg viewBox="0 0 320 90" preserveAspectRatio="xMidYMin slice" aria-hidden>
      <g fill="none" stroke="#dcc59a" strokeWidth="1.4">
        <path d="M110 88V46M210 88V46" />
        <path d="M100 46h120" />
        <path d="M104 46c0-22 26-34 56-40 30 6 56 18 56 40" />
        <path d="M118 46c0-14 18-24 42-28 24 4 42 14 42 28" opacity=".6" />
        <path d="M160 6V0" />
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} d={`M${112 + i * 16} 46q8 10 16 0`} />
        ))}
      </g>
      <circle cx="160" cy="2" r="3" fill="#dcc59a" />
      <g className="flicker-fire">
        <path d="M160 86c-8-6-8-14 0-24 8 10 8 18 0 24z" fill="#d4a650" />
        <path d="M160 86c-4-3-4-8 0-13 4 5 4 10 0 13z" fill="#f8efdc" />
      </g>
      {[30, 60, 260, 290].map((x, i) => (
        <path key={x} d={`M${x} 0v${30 + (i % 2) * 14}`} stroke="#dcc59a" strokeDasharray="3 4" />
      ))}
      {[30, 60, 260, 290].map((x, i) => (
        <circle key={x} cx={x} cy={34 + (i % 2) * 14} r="4" fill="#9e4a5a" stroke="#dcc59a" />
      ))}
    </svg>
  )
}

/** Marigold toran with a puja thali: diya, roli and akshat */
function TilakDeco() {
  return (
    <svg viewBox="0 0 320 90" preserveAspectRatio="xMidYMin slice" aria-hidden>
      <path d="M0 6q160 34 320 0" fill="none" stroke="#dcc59a" strokeWidth="1.2" />
      {[24, 56, 88, 120, 200, 232, 264, 296].map((x, i) => {
        const y = 6 + 34 * (1 - ((x - 160) / 160) ** 2) * 0.5
        return (
          <g key={x} className="sway" style={{ animationDelay: `${-i * 0.35}s` }}>
            <path d={`M${x} ${y}v${10 + (i % 2) * 6}`} stroke="#dcc59a" strokeWidth=".8" />
            <circle cx={x} cy={y + 14 + (i % 2) * 6} r="4" fill={i % 2 ? '#f0a030' : '#e8722a'} stroke="#b8552a" strokeWidth=".5" />
          </g>
        )
      })}
      {/* thali */}
      <g transform="translate(160 62)">
        <ellipse rx="40" ry="10" fill="#d9b46a" stroke="#9a7a45" />
        <ellipse rx="32" ry="7" fill="none" stroke="#9a7a45" strokeWidth=".6" opacity=".7" />
        <circle cx="-18" cy="0" r="5" fill="#c2302a" />
        <circle cx="18" cy="0" r="5" fill="#f3e9d2" />
        <path d="M-8 2h16c-1 5-4 7-8 7s-7-2-8-7z" fill="#a8844a" />
        <g className="flicker-fire">
          <path d="M0 2c-4-3-4-8 0-14 4 6 4 11 0 14z" fill="#f0a030" />
          <path d="M0 2c-2-2-2-4 0-7 2 3 2 5 0 7z" fill="#fff4d6" />
        </g>
      </g>
    </svg>
  )
}

/** Evening reception: strings of fairy lights and a candle-lit chandelier */
function ReceptionDeco() {
  const strand = (x0: number, dir: 1 | -1) =>
    [0.14, 0.32, 0.5, 0.68, 0.86].map((k, i) => {
      const x = x0 + dir * 124 * k
      const y = 8 + 4 * 26 * k * (1 - k)
      return (
        <g key={`${x0}-${i}`} className="sway" style={{ animationDelay: `${-i * 0.45}s` }}>
          <path d={`M${x} ${y}v6`} stroke="#a8763a" strokeWidth=".8" />
          <circle cx={x} cy={y + 11} r="8" fill="#ffc94d" opacity=".3" />
          <ellipse cx={x} cy={y + 11} rx="3.2" ry="4.4" fill="#ffd873" stroke="#c0904a" strokeWidth=".6" />
        </g>
      )
    })
  return (
    <svg viewBox="0 0 320 90" preserveAspectRatio="xMidYMin slice" aria-hidden>
      <path d="M0 8q62 52 124 0M320 8q-62 52 -124 0" fill="none" stroke="#a8763a" strokeWidth="1" />
      {strand(0, 1)}
      {strand(320, -1)}
      {/* chandelier */}
      <circle cx="160" cy="44" r="40" fill="#fff" opacity=".45" />
      <g fill="none" stroke="#a8763a" strokeWidth="1.5" strokeLinecap="round">
        <path d="M160 0v24" />
        <path d="M160 58c-12 8-24 4-24-8M160 58c12 8 24 4 24-8" />
        <path d="M160 60c-22 14-42 6-42-12M160 60c22 14 42 6 42-12" />
      </g>
      <path d="M160 22c7 7 7 13 2 19 6 6 5 14-2 21-7-7-8-15-2-21-5-6-5-12 2-19z" fill="#c0904a" stroke="#8a5f2c" strokeWidth=".6" />
      {[118, 136, 184, 202].map((x) => (
        <g key={x} transform={`translate(${x} ${x === 118 || x === 202 ? 46 : 48})`}>
          <path d="M-5 2h10l-2 3h-6z" fill="#c0904a" />
          <path d="M-1.8 2v-9h3.6v9z" fill="#fffaf0" stroke="#c0904a" strokeWidth=".4" />
          <g className="flicker-fire">
            <path d="M0 -7c-3-3-3-6 0-10 3 4 3 7 0 10z" fill="#f0902a" />
          </g>
        </g>
      ))}
      <g fill="#fff" stroke="#a8763a" strokeWidth=".4">
        {[[127, 68], [143, 67], [160, 70], [177, 67], [193, 68]].map(([x, y]) => (
          <path key={x} d={`M${x} ${y}l2.4 5-2.4 5-2.4-5z`} />
        ))}
      </g>
    </svg>
  )
}

export function EventDeco({ theme }: { theme: EventTheme }) {
  if (theme === 'tilak') return <TilakDeco />
  if (theme === 'haldi' || theme === 'mehendi') return <HaldiDeco />
  if (theme === 'sangeet') return <SangeetDeco />
  if (theme === 'reception') return <ReceptionDeco />
  return <WeddingDeco />
}
