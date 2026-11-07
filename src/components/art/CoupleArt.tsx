/**
 * Illustrated Rajput bride and groom facing each other, holding a varmala.
 * viewBox 0 0 400 520 (ground at y≈496). Crops of the same drawing are used
 * for the "Meet the Bride / Groom" portraits.
 */

/** Points along a cubic Bézier, for stringing flowers on the garland */
function cubic(p0: number[], p1: number[], p2: number[], p3: number[], n: number) {
  return Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1)
    const u = 1 - t
    return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k])
  })
}

function Garland() {
  const strand = (p: number[][], n: number, offset: number) =>
    cubic(p[0], p[1], p[2], p[3], n).map(([x, y], i) => {
      const k = (i + offset) % 3
      return (
        <g key={`${offset}-${i}`} transform={`translate(${x} ${y})`}>
          <circle r={k === 1 ? 4.6 : 4} fill={k === 0 ? '#b5182f' : k === 1 ? '#e9a23b' : '#fbf3e6'} />
          <circle r={k === 1 ? 2 : 1.6} fill={k === 0 ? '#7a0f20' : k === 1 ? '#c26a14' : '#e8d9bf'} />
        </g>
      )
    })
  return (
    <g className="varmala">
      {strand([[201, 196], [186, 330], [246, 330], [226, 198]], 26, 0)}
      {strand([[205, 200], [196, 312], [238, 312], [222, 202]], 20, 1)}
      <path d="M212 318l-4 16M216 318l4 16" stroke="#e9a23b" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="208" cy="337" r="3.5" fill="#b5182f" />
      <circle cx="221" cy="337" r="3.5" fill="#b5182f" />
    </g>
  )
}

export function CoupleDefs() {
  return (
    <defs>
      <radialGradient id="cpSkinB" cx=".6" cy=".4" r=".8">
        <stop offset="0" stopColor="#f2c3a2" />
        <stop offset="1" stopColor="#d79a77" />
      </radialGradient>
      <radialGradient id="cpSkinG" cx=".4" cy=".4" r=".8">
        <stop offset="0" stopColor="#e2aa86" />
        <stop offset="1" stopColor="#bf8160" />
      </radialGradient>
      <linearGradient id="cpLehenga" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#d4415c" />
        <stop offset=".55" stopColor="#a81d3a" />
        <stop offset="1" stopColor="#6e0f24" />
      </linearGradient>
      <linearGradient id="cpBlouse" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#c22a45" />
        <stop offset="1" stopColor="#7a1228" />
      </linearGradient>
      <linearGradient id="cpSherwani" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#7e2436" />
        <stop offset=".6" stopColor="#5a1626" />
        <stop offset="1" stopColor="#3a0c17" />
      </linearGradient>
      <linearGradient id="cpSafa" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f0a24c" />
        <stop offset=".6" stopColor="#d47a26" />
        <stop offset="1" stopColor="#a8541a" />
      </linearGradient>
      <linearGradient id="cpGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fbeec8" />
        <stop offset=".5" stopColor="#d8b46a" />
        <stop offset="1" stopColor="#9a7432" />
      </linearGradient>
      <linearGradient id="cpVeil" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f08aa0" stopOpacity=".75" />
        <stop offset="1" stopColor="#d4415c" stopOpacity=".45" />
      </linearGradient>
      <pattern id="cpButi" width="16" height="18" patternUnits="userSpaceOnUse">
        <circle cx="4" cy="4" r="1.3" fill="#f3d58c" />
        <circle cx="12" cy="13" r="1.3" fill="#f3d58c" />
      </pattern>
    </defs>
  )
}

function Groom() {
  return (
    <g className="groom">
      {/* safa tail hanging behind */}
      <path d="M284 88c10 40 14 90 12 150l-10 2c0-56-4-104-12-146z" fill="url(#cpSafa)" />
      <path d="M287 100c5 40 7 86 5 134" stroke="#a8541a" strokeWidth="1" opacity=".6" fill="none" />

      {/* talwar at the hip */}
      <path d="M292 258l20 132" stroke="url(#cpGold)" strokeWidth="6" strokeLinecap="round" />
      <path d="M289 252l12-4M292 246c-2-6 2-10 6-10" stroke="#d8b46a" strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* churidar + mojari */}
      <path d="M236 380h26l-3 110h-19z" fill="#efe3cc" />
      <path d="M266 380h26l-3 110h-19z" fill="#e5d6ba" />
      <path d="M240 400l18 0M240 420l17 0M241 440l16 0M270 400l18 0M270 420l17 0" stroke="#cbb790" strokeWidth=".8" />
      <path d="M216 496c2-8 14-8 26-6v6z" fill="url(#cpGold)" />
      <path d="M246 496c2-8 14-8 26-6v6z" fill="url(#cpGold)" />

      {/* sherwani */}
      <path d="M240 146c10-6 34-6 48 2 8 42 12 112 16 232h-82c2-80 6-160 18-234z" fill="url(#cpSherwani)" />
      <path d="M240 146c10-6 34-6 48 2 8 42 12 112 16 232h-82c2-80 6-160 18-234z" fill="url(#cpButi)" opacity=".55" />
      <path d="M222 368h82v12h-82z" fill="url(#cpGold)" />
      <path d="M249 154v214" stroke="url(#cpGold)" strokeWidth="5" />
      {[168, 188, 208, 228, 248].map((y) => (
        <circle key={y} cx="249" cy={y} r="2.4" fill="#fbeec8" stroke="#9a7432" strokeWidth=".6" />
      ))}
      {/* stole */}
      <path d="M288 150c-14 44-34 96-50 156l12 4c14-58 32-108 46-152z" fill="#ecd7a4" />
      <path d="M288 150c-14 44-34 96-50 156" stroke="#b5182f" strokeWidth="1.6" fill="none" />
      <path d="M296 158c-14 44-32 94-46 152" stroke="#9a7432" strokeWidth="1.2" fill="none" />

      {/* neck + collar */}
      <path d="M252 130h16l2 20h-20z" fill="url(#cpSkinG)" />
      <path d="M248 144h26v9h-26z" fill="url(#cpGold)" />

      {/* pearl mala */}
      <path d="M252 152c-6 44 26 52 30 0" stroke="#fffaf0" strokeWidth="3.4" strokeDasharray="0.1 5" strokeLinecap="round" fill="none" />
      <path d="M254 152c-2 30 22 36 24 0" stroke="#fffaf0" strokeWidth="3" strokeDasharray="0.1 4.6" strokeLinecap="round" fill="none" />
      <circle cx="266" cy="190" r="4" fill="#b5182f" stroke="#d8b46a" strokeWidth="1.2" />

      {/* arm reaching to the garland */}
      <path d="M248 156c-8 20-14 34-14 46 0 6 -4 2-10-4" stroke="url(#cpSherwani)" strokeWidth="15" strokeLinecap="round" fill="none" />
      <path d="M232 196l-6-5" stroke="url(#cpGold)" strokeWidth="13" strokeLinecap="round" />
      <ellipse cx="223" cy="197" rx="7" ry="6" fill="url(#cpSkinG)" />

      {/* face (profile, facing left) */}
      <path
        d="M250 80c-8 4-12 10-12 17 0 5-3 9-7 14l5 2c-1 3-1 5 1 6-2 2-1 5 2 7 1 5 5 8 12 9l3 15h17l-2-22c6-12 4-38-19-48z"
        fill="url(#cpSkinG)"
      />
      <ellipse cx="263" cy="106" rx="4" ry="6" fill="#bf8160" />
      <path d="M242 99q-4 2-7 0" stroke="#2a1410" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M236 93q4-3 9-1" stroke="#2a1410" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* Rajput moustache */}
      <path d="M235 118c4-3 10-3 14 1 4 4 8 2 9-1-1 6-8 8-12 4-3-2-7-3-11-4z" fill="#2a1410" />
      <path d="M236 123q3 1 5 0" stroke="#8a3a2a" strokeWidth="1.2" fill="none" />
      {/* hair at the nape */}
      <path d="M268 112c6 4 8 12 4 20-2-8-4-12-6-14z" fill="#2a1410" />

      {/* kesariya safa */}
      <path d="M236 94c-4-22 10-36 30-36s28 14 24 34c-8-4-20-6-28-4-10 2-18 4-26 6z" fill="url(#cpSafa)" />
      <path d="M240 86c12-8 30-12 46-6M238 78c14-10 34-12 48-4M244 68c10-6 24-8 36-2" stroke="#a8541a" strokeWidth="1.3" fill="none" opacity=".75" />
      <path d="M241 90c14-6 30-8 46-4" stroke="#fbeec8" strokeWidth="1.6" fill="none" strokeDasharray="1 3" />
      {/* turra fan */}
      <path d="M284 66c6-14 18-18 28-16-6 6-10 12-12 22z" fill="url(#cpSafa)" stroke="#a8541a" strokeWidth=".8" />
      {/* sarpech + kalgi */}
      <path d="M257 64c-2-14 2-24 8-30-1 10 0 20-3 30z" fill="#fffaf0" stroke="#e0d2b0" strokeWidth=".6" />
      <circle cx="258" cy="70" r="5" fill="url(#cpGold)" />
      <circle cx="258" cy="70" r="2" fill="#b5182f" />
      <path d="M254 74q-2 8 0 12M258 75v12M262 74q2 8 0 12" stroke="#fffaf0" strokeWidth="1.6" strokeDasharray="0.1 3" strokeLinecap="round" />
    </g>
  )
}

function Bride() {
  return (
    <g className="bride">
      {/* odhni falling behind */}
      <path d="M150 84c-22-12-46-2-52 22-6 40-12 120-34 220-10 50-18 110-22 168h48c4-80 10-170 22-250 6-40 16-70 30-92z" fill="url(#cpVeil)" />
      <path d="M150 84c-22-12-46-2-52 22-6 40-12 120-34 220-10 50-18 110-22 168" stroke="url(#cpGold)" strokeWidth="3" fill="none" />

      {/* lehenga */}
      <path d="M112 232h48c18 70 46 160 76 258-40 10-150 10-196 0 30-98 54-188 72-258z" fill="url(#cpLehenga)" />
      <path d="M112 232h48c18 70 46 160 76 258-40 10-150 10-196 0 30-98 54-188 72-258z" fill="url(#cpButi)" opacity=".6" />
      <path d="M126 240l-26 250M138 240l-6 252M148 240l18 252M156 240l44 250" stroke="#6e0f24" strokeWidth="1" opacity=".45" />
      <path d="M52 440c50 10 130 10 172 0" stroke="url(#cpGold)" strokeWidth="5" fill="none" />
      <path d="M42 476c56 12 142 12 190 0" stroke="url(#cpGold)" strokeWidth="9" fill="none" />
      <path d="M44 470c56 12 140 12 186 0" stroke="#b5182f" strokeWidth="1.2" fill="none" strokeDasharray="2 3" />
      <path d="M110 236h52" stroke="url(#cpGold)" strokeWidth="6" />

      {/* blouse */}
      <path d="M126 158c8-4 26-4 34 2l8 40c-2 14-8 26-12 32h-44c-2-22 0-52 14-74z" fill="url(#cpBlouse)" />
      <path d="M126 158c8-4 26-4 34 2l8 40c-2 14-8 26-12 32h-44c-2-22 0-52 14-74z" fill="url(#cpButi)" opacity=".5" />
      {/* neck */}
      <path d="M138 140h12l2 20h-14z" fill="url(#cpSkinB)" />
      {/* aad necklace */}
      <path d="M138 156c6 8 16 10 24 6l-2 14c-8 4-18 2-24-6z" fill="url(#cpGold)" stroke="#9a7432" strokeWidth=".6" />
      <circle cx="150" cy="168" r="3" fill="#b5182f" />
      <circle cx="142" cy="163" r="2" fill="#2f7a4a" />
      <circle cx="158" cy="166" r="2" fill="#2f7a4a" />
      <path d="M138 172c8 8 18 8 24 4" stroke="#fffaf0" strokeWidth="2" strokeDasharray="0.1 3.6" strokeLinecap="round" fill="none" />

      {/* arms holding the garland, with chuda */}
      <path d="M156 168c10 14 16 28 18 34 4 8 14 2 24-6" stroke="url(#cpSkinB)" strokeWidth="11" strokeLinecap="round" fill="none" />
      <path d="M176 196l14-6" stroke="#b5182f" strokeWidth="12" strokeLinecap="butt" />
      <path d="M180 194l3-1M185 192l3-1" stroke="#fbf3e6" strokeWidth="12" />
      <ellipse cx="202" cy="195" rx="6.5" ry="5.5" fill="url(#cpSkinB)" />
      <path d="M199 193q3 2 6 0" stroke="#9a3a1a" strokeWidth="1" fill="none" />
      <path d="M132 172c4 26 12 38 26 40 12 2 30-6 44-12" stroke="url(#cpSkinB)" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M168 210l12-4" stroke="#b5182f" strokeWidth="11" />
      <path d="M172 209l3-1M178 207l3-1" stroke="#fbf3e6" strokeWidth="11" />
      <ellipse cx="205" cy="200" rx="6" ry="5" fill="url(#cpSkinB)" />

      {/* hair + bun */}
      <circle cx="122" cy="122" r="11" fill="#1f0e0a" />
      <path d="M150 90c-20-4-34 10-32 30 1 12 8 20 16 24-4-16-2-38 16-54z" fill="#1f0e0a" />

      {/* face (profile, facing right) */}
      <path
        d="M150 92c8 4 12 10 12 17 1 5 4 10 8 15l-5 2c1 3 1 5-1 6 2 2 1 5-2 7-1 4-5 7-11 8l-3 13h-14l2-18c-6-10-6-38 14-50z"
        fill="url(#cpSkinB)"
      />
      <path d="M153 113q4 2 7 0" stroke="#2a1410" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M153 112l-2-2M156 113l-1-2.5M159 113l0-2.5" stroke="#2a1410" strokeWidth=".8" />
      <path d="M152 106q5-3 10-1" stroke="#2a1410" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M163 131c2 0 3 1 3 2-1 1-2 2-4 2" fill="#b5182f" />
      <ellipse cx="156" cy="124" rx="5" ry="3" fill="#e88a8a" opacity=".35" />
      <circle cx="157" cy="101" r="1.2" fill="#b5182f" />
      {/* nath with chain */}
      <circle cx="167" cy="128" r="6.5" fill="none" stroke="url(#cpGold)" strokeWidth="1.6" />
      <circle cx="166" cy="134" r="1.6" fill="#fffaf0" />
      <path d="M163 124c-8-6-18-4-24 0" stroke="#fffaf0" strokeWidth="1.2" strokeDasharray="0.1 2.6" strokeLinecap="round" fill="none" />
      {/* jhumka */}
      <path d="M139 128v6" stroke="#d8b46a" strokeWidth="1.2" />
      <path d="M134 140a5 5 0 0 1 10 0z" fill="url(#cpGold)" />
      <path d="M135 141l-1 3M139 141v3M143 141l1 3" stroke="#fffaf0" strokeWidth="1.2" strokeDasharray="0.1 2" strokeLinecap="round" />

      {/* odhni over the head (front layer) */}
      <path d="M156 88c-12-10-32-10-42 2-8 10-10 26-8 40 4-14 12-30 26-36 8-4 16-6 24-6z" fill="url(#cpVeil)" />
      <path d="M156 88c-12-10-32-10-42 2-8 10-10 26-8 40" stroke="url(#cpGold)" strokeWidth="2.6" fill="none" />
      {/* borla */}
      <path d="M151 91l4-6" stroke="#d8b46a" strokeWidth="1" />
      <circle cx="156" cy="86" r="4.2" fill="url(#cpGold)" />
      <circle cx="156" cy="86" r="1.6" fill="#b5182f" />
    </g>
  )
}

/** Full illustration. `crop` limits it to the bride or groom (for portraits). */
export function CoupleArt({ crop }: { crop?: 'bride' | 'groom' }) {
  const viewBox = crop === 'bride' ? '62 52 150 206' : crop === 'groom' ? '196 26 150 206' : '20 20 360 490'
  return (
    <svg viewBox={viewBox} preserveAspectRatio={crop ? 'xMidYMin slice' : 'xMidYMax meet'} className="couple-art" aria-hidden>
      <CoupleDefs />
      {!crop && <ellipse cx="200" cy="497" rx="150" ry="10" fill="#1f0a10" opacity=".35" />}
      <Bride />
      <Groom />
      <Garland />
    </svg>
  )
}
