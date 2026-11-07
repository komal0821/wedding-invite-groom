import { FortArt } from './RajputArt'

const GOLD = '#dcc59a'
const GOLD_D = '#b8955a'
const SKIN = '#c98d6a'
const IVORY = '#f5ead3'
const SAFFRON = '#e0792a'
const RED = '#9e2a3a'

/** A walking attendant in kurta-dhoti and pagdi; feet on y=140 */
function Walker({ x, pagdi, kurta = IVORY, children }: { x: number; pagdi: string; kurta?: string; children?: React.ReactNode }) {
  return (
    <g transform={`translate(${x} 0)`}>
      {/* legs */}
      <path d="M-4 112l-3 28M4 112l4 28" stroke="#efe3cc" strokeWidth="4" strokeLinecap="round" />
      <path d="M-9 140h5M6 140h5" stroke="#5a2a1a" strokeWidth="2.4" strokeLinecap="round" />
      {/* kurta */}
      <path d="M-7 78h14l5 36h-24z" fill={kurta} stroke="#c9b28a" strokeWidth=".6" />
      <path d="M-11 112h22" stroke={GOLD_D} strokeWidth="1.2" />
      <path d="M0 78v20" stroke={GOLD_D} strokeWidth=".8" />
      {/* head + pagdi with its tail */}
      <circle cx="0" cy="70" r="5.6" fill={SKIN} />
      <path d="M-6 68q6-11 12 0q-6-3-12 0z" fill={pagdi} />
      <path d="M-6 67q-4 4-3 11l2-.4q0-5 2-8z" fill={pagdi} />
      <circle cx="1" cy="62" r="1.3" fill={GOLD} />
      {children}
    </g>
  )
}

/** Torch-bearer: arm raised, mashaal flame flickering */
function Mashaal({ x }: { x: number }) {
  return (
    <Walker x={x} pagdi={RED}>
      <path d="M5 82l7-10" stroke={IVORY} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M12 82V36" stroke="#7a5a2a" strokeWidth="2.2" />
      <path d="M8.5 38h7l-1 5h-5z" fill={GOLD_D} />
      <circle cx="12" cy="28" r="16" fill="url(#bxGlow)" />
      <path className="bx-flame" d="M12 37c-6-3-6-9-2-14 0 3 2 4 3 4-1-4 1-8 4-10-1 5 3 7 2 13-1 4-4 7-7 7z" fill="#f6b73c" />
      <path className="bx-flame" d="M12 36c-3-2-3-5-1-8 0 2 1 2 2 2 0-2 1-4 2-5 0 3 1 4 1 7-1 2-2 4-4 4z" fill="#fff0b0" />
    </Walker>
  )
}

/** Groom on a decorated white ghodi, under the royal chhatra */
function GroomOnHorse() {
  return (
    <g className="bx-ride">
      {/* tail */}
      <path d="M142 84c-8 6-10 18-6 30 1-8 4-16 9-22z" fill="#e3d8c4" />
      {/* legs (back pair darker) */}
      <g stroke="#ddd0b8" strokeWidth="5" strokeLinecap="round">
        <path className="bx-leg-b" d="M152 100l-2 38M199 98l3 40" />
      </g>
      <g stroke="#f3ece0" strokeWidth="5" strokeLinecap="round">
        <path className="bx-leg-a" d="M160 102l1 36M193 100l-3 38" />
      </g>
      <path d="M146 139h8M157 139h8M187 139h8M199 139h8" stroke="#3a2418" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M147 132h7M158 132h7M188 132h7M200 132h7" stroke={GOLD} strokeWidth="1.4" />
      {/* body, neck, head */}
      <ellipse cx="174" cy="92" rx="33" ry="15" fill="#f3ece0" stroke="#c9b79a" strokeWidth=".8" />
      <path d="M190 86l10-26 8-6 6 2-4 26-12 10z" fill="#f3ece0" stroke="#c9b79a" strokeWidth=".8" />
      <path d="M206 54l18 12c3 2 2 6-2 6l-13-3-7-7z" fill="#f3ece0" stroke="#c9b79a" strokeWidth=".8" />
      <path d="M206 55l1-6 3 5z" fill="#e3d8c4" />
      <circle cx="212" cy="60" r="1.1" fill="#1f0a10" />
      {/* mane */}
      <path d="M199 62c-2 8-4 16-8 24" stroke="#d8cbb2" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* head plume (kalgi) and gold bridle */}
      <path d="M207 52c-2-8 1-14 6-18-1 6 0 11-3 18z" fill={RED} />
      <path d="M208 50c0-6 2-10 5-13" stroke={GOLD} strokeWidth="1" fill="none" />
      <path d="M206 58l14 9M210 56l-2 12M200 66l8 2" stroke={GOLD} strokeWidth="1.3" fill="none" />
      <path d="M200 66q10 10 22 4" stroke={GOLD_D} strokeWidth=".8" fill="none" />
      {/* jhool: red-and-gold saddle cloth with tassels */}
      <path d="M150 78h44v18q-22 9-44 0z" fill={RED} stroke={GOLD} strokeWidth="1.4" />
      <path d="M154 82h36v10q-18 6-36 0z" fill="none" stroke={GOLD} strokeWidth=".7" strokeDasharray="2 1.6" />
      {[152, 160, 168, 176, 184, 192].map((x, i) => (
        <circle key={x} cx={x} cy={i === 0 || i === 5 ? 97 : 100} r="1.6" fill={GOLD} />
      ))}
      {/* neck garland */}
      <path d="M195 70q4 8 12 6" stroke="#f39a1e" strokeWidth="3" fill="none" strokeDasharray="2.4 1" strokeLinecap="round" />

      {/* the groom */}
      <path d="M168 78l3 18 7 2" stroke="#efe3cc" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M176 99h6" stroke="#5a2a1a" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M163 80l3-28q7-6 14 0l3 28z" fill={IVORY} stroke="#c9b28a" strokeWidth=".6" />
      <path d="M172 52v26M164 72h18" stroke={GOLD_D} strokeWidth=".8" />
      <path d="M166 54q6 14 12 0" stroke="#f39a1e" strokeWidth="2.4" fill="none" strokeDasharray="2 1" />
      {/* arm holding the reins */}
      <path d="M178 56l10 14 9-2" stroke={IVORY} strokeWidth="3.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M197 68l9-8" stroke={GOLD} strokeWidth=".7" />
      {/* talwar at the waist */}
      <path d="M165 74q-10 6-17 16" stroke={GOLD} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M163 72l4 4" stroke={GOLD_D} strokeWidth="2.4" />
      {/* head, saffron safa with kalgi, sehra */}
      <circle cx="173" cy="43" r="6" fill={SKIN} />
      <path d="M166 42q7-14 15 0q-7-4-15 0z" fill={SAFFRON} />
      <path d="M166 41q-6 5-5 16l2.2-.4q0-8 4-12z" fill={SAFFRON} />
      <path d="M168 37q6-3 12 1" stroke="#b5521a" strokeWidth=".6" fill="none" />
      <path d="M175 33c-1-6 2-10 5-12-1 5 0 8-3 12z" fill="#fff6e0" />
      <circle cx="175" cy="35" r="1.6" fill={RED} stroke={GOLD} strokeWidth=".6" />
      <g stroke={GOLD} strokeWidth=".7" opacity=".9">
        {[169, 171, 173, 175, 177, 179].map((x) => (
          <path key={x} d={`M${x} 40v${x === 169 || x === 179 ? 8 : 11}`} />
        ))}
      </g>

      {/* royal chhatra held over the groom */}
      <path d="M134 90L166 16" stroke="#7a5a2a" strokeWidth="1.6" />
      <g className="bx-chhatra">
        <path d="M144 22q24-22 48 0z" fill={RED} stroke={GOLD} strokeWidth="1.2" />
        <path d="M152 20q16-14 32 0" stroke={GOLD} strokeWidth=".7" fill="none" />
        <path d={'M144 22' + Array.from({ length: 8 }, () => 'q3 4 6 0').join('')} fill="none" stroke={GOLD} strokeWidth="1.2" />
        {[146, 152, 158, 164, 170, 176, 182, 188].map((x) => (
          <path key={x} d={`M${x + 1} 24v3`} stroke={GOLD} strokeWidth="1" />
        ))}
        <circle cx="168" cy="10" r="2.2" fill={GOLD} />
      </g>
    </g>
  )
}

/** Dhol player leading the procession */
function Dholi({ x }: { x: number }) {
  return (
    <Walker x={x} pagdi="#d2557a" kurta="#f0e2c4">
      {/* dhol slung at the waist */}
      <rect x="-10" y="92" width="22" height="14" rx="4" fill={RED} stroke={GOLD} strokeWidth="1" />
      <path d="M-10 99h22" stroke="none" />
      <path d="M-8 93l4 12 4-12 4 12 4-12 4 12" stroke={GOLD} strokeWidth=".8" fill="none" />
      <ellipse cx="12" cy="99" rx="2.4" ry="7" fill="#efe3cc" stroke={GOLD_D} strokeWidth=".6" />
      <ellipse cx="-10" cy="99" rx="2.4" ry="7" fill="#efe3cc" stroke={GOLD_D} strokeWidth=".6" />
      <path d="M-6 80l14 12" stroke={GOLD_D} strokeWidth=".8" />
      {/* drumming arm with the stick */}
      <g className="bx-stick">
        <path d="M4 80l9 9" stroke="#f0e2c4" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M13 89l3 8" stroke="#5a2a1a" strokeWidth="1.4" strokeLinecap="round" />
      </g>
      <path d="M-4 80l-8 12" stroke="#f0e2c4" strokeWidth="3.4" strokeLinecap="round" />
    </Walker>
  )
}

/** Night baraat in front of a Rajput hill fort */
export function BaraatScene() {
  return (
    <div className="baraat-scene">
      <div className="baraat-fort">
        <FortArt />
      </div>
      <svg className="baraat-svg" viewBox="0 0 360 150" aria-hidden>
        <defs>
          <radialGradient id="bxGlow">
            <stop offset="0" stopColor="#f6c25a" stopOpacity=".55" />
            <stop offset="1" stopColor="#f6c25a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="bxGround" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4a1d2a" />
            <stop offset="1" stopColor="#2a1018" />
          </linearGradient>
        </defs>
        <path d="M0 138h360v12H0z" fill="url(#bxGround)" />
        <path d="M0 138.5h360" stroke={GOLD} strokeOpacity=".35" strokeWidth=".8" />
        {/* marigold petals on the path */}
        {[22, 70, 104, 226, 248, 300, 334].map((x, i) => (
          <circle key={x} cx={x} cy={143 + (i % 3) * 2} r="1.3" fill={i % 2 ? '#f6c12c' : '#f39a1e'} opacity=".85" />
        ))}

        <g className="bx-walk bx-walk-1">
          <Mashaal x={44} />
        </g>
        <g className="bx-walk bx-walk-2">
          <Walker x={130} pagdi={SAFFRON}>
            <path d="M-4 82l6 4 2-0.5" stroke={IVORY} strokeWidth="3.2" fill="none" strokeLinecap="round" />
          </Walker>
        </g>
        <GroomOnHorse />
        <g className="bx-walk bx-walk-1">
          <Dholi x={256} />
        </g>
        <g className="bx-walk bx-walk-2">
          <Mashaal x={312} />
        </g>
      </svg>
    </div>
  )
}
