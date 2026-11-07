import { useLayoutEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { wedding } from '../data/wedding'
import { gsap, REDUCED } from '../lib/motion'
import { Lotus } from '../components/art/Ornaments'
import { Sparkles } from '../components/Sparkles'
import { useLang } from '../lib/lang'

/** Rectangle whose edges are rows of outward semicircles (scallops) */
function scallopPath(w: number, h: number, r: number) {
  const m = r + 2
  const nx = Math.max(3, Math.round((w - 2 * m) / (2 * r)))
  const ny = Math.max(3, Math.round((h - 2 * m) / (2 * r)))
  const sx = (w - 2 * m) / nx
  const sy = (h - 2 * m) / ny
  let d = `M${m} ${m}`
  for (let i = 0; i < nx; i++) d += `a${sx / 2} ${sx / 2} 0 0 1 ${sx} 0`
  for (let i = 0; i < ny; i++) d += `a${sy / 2} ${sy / 2} 0 0 1 0 ${sy}`
  for (let i = 0; i < nx; i++) d += `a${sx / 2} ${sx / 2} 0 0 1 ${-sx} 0`
  for (let i = 0; i < ny; i++) d += `a${sy / 2} ${sy / 2} 0 0 1 0 ${-sy}`
  return d + 'z'
}

export function Story() {
  const ref = useRef<HTMLElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const { lang, t, s } = useLang()
  const words = t(wedding.story.message).split(/\s+/)

  // The frame path depends on the box size, so measure it
  useLayoutEffect(() => {
    const el = frameRef.current!
    const ro = new ResizeObserver(() => {
      const width = el.offsetWidth
      const height = el.offsetHeight
      setSize((s) => (Math.abs(s.w - width) > 1 || Math.abs(s.h - height) > 1 ? { w: width, h: height } : s))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useGSAP(
    () => {
      if (REDUCED || !size.w) return
      // Border draws itself as the frame scrolls through the viewport
      gsap.fromTo(
        '.frame-line',
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: { trigger: frameRef.current, start: 'top 85%', end: 'bottom 75%', scrub: 0.6 },
        },
      )
      gsap
        .timeline({ scrollTrigger: { trigger: '.lotus-wrap', start: 'top 85%', once: true } })
        .from('.lotus-wrap', { scale: 0.2, rotate: -120, opacity: 0, duration: 1.2, ease: 'back.out(1.6)' })
        .from('.lotus-petal', { rotate: 0, svgOrigin: '60 70', duration: 1, stagger: 0.06, ease: 'back.out(2)' }, 0.5)
      gsap.fromTo(
        '.story-word',
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: { trigger: '.story-text', start: 'top 78%', end: 'bottom 45%', scrub: 0.5 },
        },
      )
    },
    { scope: ref, dependencies: [size.w > 0, lang], revertOnUpdate: true },
  )

  return (
    <section ref={ref} className="section story on-dark kangura">
      <div className="section-inner">
        <div className="lotus-wrap">
          <Lotus />
          <Sparkles count={6} />
        </div>
        <div ref={frameRef} className="story-frame">
          {size.w > 0 && (
            <svg className="frame-svg" width={size.w} height={size.h} aria-hidden>
              <path className="frame-line" pathLength={1} d={scallopPath(size.w, size.h, 9)} />
              <rect
                className="frame-line thin"
                pathLength={1}
                x={24}
                y={24}
                width={size.w - 48}
                height={size.h - 48}
                rx={10}
              />
            </svg>
          )}
          {['tl', 'tr', 'bl', 'br'].map((c) => (
            <span key={c} className={`frame-corner ${c}`} aria-hidden />
          ))}
          <p className="eyebrow" data-reveal>
            {s.story.eyebrow}
          </p>
          <h2 className="heading script shimmer story-title" data-reveal>
            {t(wedding.story.title)}
          </h2>
          <p className="story-text">
            {words.map((w, i) => (
              <span key={`${lang}-${i}`} className="story-word">
                {w}{' '}
              </span>
            ))}
          </p>
          <p className="story-sign script">
            {t(wedding.bride.name)} {s.hero.amp} {t(wedding.groom.name)}
          </p>
        </div>
      </div>
    </section>
  )
}
