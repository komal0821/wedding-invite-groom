import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { wedding } from '../data/wedding'
import { gsap, REDUCED } from '../lib/motion'
import { Sparkles } from '../components/Sparkles'
import { useLang } from '../lib/lang'
import { longDate } from '../lib/dates'

/**
 * Where in the painting things are, in % of its width / height.
 * Update these if you replace public/images/mandap-scene.*
 */
const SCENE = {
  fire: [48.8, 87],
  diyas: [
    [19, 77.5],
    [84, 77.5],
  ],
}

export function MandapReveal() {
  const ref = useRef<HTMLElement>(null)
  const { lang, t, s } = useLang()
  const wed = wedding.events.find((e) => e.id === 'wedding')
  const names = `${t(wedding.bride.name)} ${s.hero.amp} ${t(wedding.groom.name)}`

  // The scene is revealed by light spreading out from the sacred fire, then a gold gleam
  // sweeps across it; afterwards the painting breathes slowly
  useGSAP(
    () => {
      if (REDUCED) return
      const [fx, fy] = SCENE.fire
      gsap
        .timeline({ scrollTrigger: { trigger: ref.current, start: 'top 35%', once: true } })
        .fromTo('.scene-fireglow', { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'power2.out' }, 0)
        .fromTo(
          '.scene-inner',
          { clipPath: `circle(0% at ${fx}% ${fy}%)` },
          { clipPath: `circle(130% at ${fx}% ${fy}%)`, duration: 2.6, ease: 'power2.inOut' },
          0.3,
        )
        .to('.scene-fireglow', { opacity: 0, duration: 1 }, 1.6)
        .from('.mandap-copy > *', { opacity: 0, y: 22, stagger: 0.12, duration: 0.9, ease: 'power2.out' }, 0.6)
        .fromTo('.scene-shine', { xPercent: -160 }, { xPercent: 160, duration: 1.5, ease: 'power1.inOut' }, 2.4)
        .to('.scene-img', { scale: 1.045, duration: 9, ease: 'sine.inOut', repeat: -1, yoyo: true }, 2.9)
    },
    { scope: ref },
  )

  const at = ([x, y]: number[]) => ({ left: `${x}%`, top: `${y}%` })
  return (
    <section ref={ref} className="mandap kangura" aria-label={s.mandap.heading}>
      <div className="scene-frame">
        <span className="scene-fireglow" style={at(SCENE.fire)} aria-hidden />
        <div className="scene-inner">
          <img className="scene-img" src={wedding.images.mandapScene} alt={names} loading="lazy" decoding="async" />
          <span className="scene-flame scene-fire" style={at(SCENE.fire)} aria-hidden />
          {SCENE.diyas.map((d) => (
            <span key={d[0]} className="scene-flame scene-diya" style={at(d)} aria-hidden />
          ))}
          <Sparkles count={16} color="#fff4d0" />
          <span className="scene-shine" aria-hidden />
        </div>
      </div>
      <div className="mandap-copy">
        <p className="eyebrow">{s.mandap.eyebrow}</p>
        <h2 className="heading script">{s.mandap.heading}</h2>
        <p className="lead">{s.mandap.lead}</p>
        {wed && (
          <p className="mandap-detail">
            {longDate(wed.start, lang)}
            <br />
            {t(wed.venue)}, {t(wed.address)}
          </p>
        )}
      </div>
    </section>
  )
}
