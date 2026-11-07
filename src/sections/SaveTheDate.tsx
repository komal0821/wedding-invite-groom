import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { wedding } from '../data/wedding'
import { gsap, REDUCED } from '../lib/motion'
import { dayNum, monthLong, monthNum, weekday, yearNum } from '../lib/dates'
import { HeartShape } from '../components/art/Ornaments'
import { Divider } from '../components/Divider'
import { Sparkles } from '../components/Sparkles'
import { useLang } from '../lib/lang'

export function SaveTheDate() {
  const ref = useRef<HTMLElement>(null)
  const { lang, s } = useLang()
  const d = wedding.weddingDate
  const hearts = [
    { key: 'day', label: s.saveDate.day, value: dayNum(d) },
    { key: 'month', label: s.saveDate.month, value: monthNum(d) },
    { key: 'year', label: s.saveDate.year, value: yearNum(d) },
  ]

  useGSAP(
    () => {
      if (REDUCED) return
      gsap
        .timeline({ scrollTrigger: { trigger: '.hearts', start: 'top 80%', once: true } })
        .from('.heart', {
          rotateY: -180,
          scale: 0.3,
          opacity: 0,
          duration: 1.1,
          stagger: 0.35,
          ease: 'back.out(2.2)',
        })
        .from('.std-weekday', { opacity: 0, y: 14, duration: 0.7 }, '-=0.3')
      // gentle heartbeat after landing
      gsap.to('.heart-inner', {
        scale: 1.06,
        duration: 0.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        repeatDelay: 1.6,
        stagger: 0.25,
        delay: 2,
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="section save-date">
      <div className="section-inner">
        <p className="eyebrow" data-reveal>
          {s.saveDate.eyebrow}
        </p>
        <h2 className="heading shimmer" data-reveal>
          {s.saveDate.heading}
        </h2>
        <div className="hearts">
          {hearts.map((h) => (
            <div key={h.key} className="heart">
              <div className="heart-inner">
                <HeartShape />
                <span className="heart-value">{h.value}</span>
              </div>
              <span className="heart-label">{h.label}</span>
            </div>
          ))}
          <Sparkles count={8} color="#dcc59a" />
        </div>
        <p className="std-weekday">
          {weekday(d, lang)} · {Number(dayNum(d))} {monthLong(d, lang)}
        </p>
        <Divider />
      </div>
    </section>
  )
}
