import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { wedding } from '../data/wedding'
import { Art } from '../components/Art'
import { BaraatScene } from '../components/art/BaraatArt'
import { Sparkles } from '../components/Sparkles'
import { useLang } from '../lib/lang'

const target = new Date(wedding.weddingDate).getTime()

function remaining() {
  const diff = Math.max(0, target - Date.now())
  return {
    done: diff === 0,
    days: Math.floor(diff / 864e5),
    hours: Math.floor(diff / 36e5) % 24,
    minutes: Math.floor(diff / 6e4) % 60,
    seconds: Math.floor(diff / 1e3) % 60,
  }
}

function Ring({ value, max, label }: { value: number; max: number; label: string }) {
  const text = String(value).padStart(2, '0')
  return (
    <div className="ring">
      <svg viewBox="0 0 100 100" aria-hidden>
        <circle cx="50" cy="50" r="44" className="ring-track" />
        <circle
          cx="50"
          cy="50"
          r="44"
          className="ring-bar"
          pathLength={1}
          style={{ strokeDashoffset: 1 - Math.min(1, value / max) }}
        />
      </svg>
      <div className="ring-value" aria-hidden>
        <AnimatePresence mode="popLayout" initial={false}>
          <m.span
            key={text}
            initial={{ rotateX: -90, opacity: 0, y: -8 }}
            animate={{ rotateX: 0, opacity: 1, y: 0 }}
            exit={{ rotateX: 90, opacity: 0, y: 8 }}
            transition={{ duration: 0.45, ease: [0.3, 0.7, 0.4, 1] }}
          >
            {text}
          </m.span>
        </AnimatePresence>
      </div>
      <span className="ring-label">{label}</span>
    </div>
  )
}

export function Countdown() {
  const [t, setT] = useState(remaining)
  const { s } = useLang()
  const c = s.countdown

  useEffect(() => {
    if (t.done) return
    const id = setInterval(() => setT(remaining()), 1000)
    return () => clearInterval(id)
  }, [t.done])

  return (
    <section className="section countdown on-dark kangura">
      <Sparkles count={14} />
      <div className="section-inner">
        <p className="eyebrow" data-reveal>
          {t.done ? c.doneEyebrow : c.eyebrow}
        </p>
        <h2 className="heading script shimmer countdown-title" data-reveal>
          {t.done ? c.doneHeading : c.heading}
        </h2>
        {!t.done && (
          <div
            className="rings"
            data-reveal="zoom"
            role="timer"
            aria-label={`${t.days} ${c.days}, ${t.hours} ${c.hours}, ${t.minutes} ${c.minutes}`}
          >
            <Ring value={t.days} max={Math.max(365, t.days)} label={c.days} />
            <Ring value={t.hours} max={24} label={c.hours} />
            <Ring value={t.minutes} max={60} label={c.minutes} />
            <Ring value={t.seconds} max={60} label={c.seconds} />
          </div>
        )}
      </div>
      <div className="baraat-wrap" data-reveal="up">
        <Art src={wedding.images.baraat}>
          <BaraatScene />
        </Art>
      </div>
    </section>
  )
}
