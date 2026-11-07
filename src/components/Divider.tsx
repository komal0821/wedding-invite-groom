import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, REDUCED } from '../lib/motion'

const origin = (_: number, el: Element) => (el as SVGElement).dataset.o ?? '160 15'

/** Gold ornamental line that draws from the centre outward */
export function Divider({ light = false }: { light?: boolean }) {
  const ref = useRef<SVGSVGElement>(null)

  useGSAP(
    () => {
      if (REDUCED) return
      gsap
        .timeline({ scrollTrigger: { trigger: ref.current, start: 'top 92%', once: true } })
        .from('.d-line', { scaleX: 0, svgOrigin: origin, duration: 1.2, ease: 'power3.inOut' })
        .from('.d-curl', { opacity: 0, scale: 0.3, svgOrigin: origin, duration: 0.6, ease: 'back.out(2)' }, 0.5)
        .from('.d-gem', { scale: 0, rotate: -90, svgOrigin: '160 15', duration: 0.8, ease: 'back.out(2.5)' }, 0.1)
    },
    { scope: ref },
  )

  const c = light ? '#dcc59a' : '#b8955a'
  return (
    <svg ref={ref} className="divider" viewBox="0 0 320 30" fill="none" aria-hidden>
      <g stroke={c} strokeWidth="1.2" strokeLinecap="round">
        <path className="d-line" data-o="138 15" d="M138 15H8" />
        <path className="d-line" data-o="182 15" d="M182 15h130" />
        <path className="d-line" data-o="130 19" d="M130 19H44" opacity=".5" />
        <path className="d-line" data-o="190 19" d="M190 19h86" opacity=".5" />
        <path className="d-curl" data-o="138 15" d="M138 15c-6-8-14-6-14 0 0 5 6 6 8 2" />
        <path className="d-curl" data-o="182 15" d="M182 15c6-8 14-6 14 0 0 5-6 6-8 2" />
      </g>
      <g className="d-gem">
        <path d="M160 3l9 12-9 12-9-12z" fill={c} />
        <path d="M160 8l5 7-5 7-5-7z" fill={light ? '#5a1a2a' : '#fbf5e9'} />
        <circle cx="160" cy="15" r="1.6" fill={c} />
      </g>
    </svg>
  )
}
