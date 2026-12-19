import { useState } from 'react'
import { m } from 'framer-motion'
import { wedding, type Person } from '../data/wedding'
import { useLang } from '../lib/lang'
import { Art } from '../components/Art'
import { CoupleArt } from '../components/art/CoupleArt'

function PhotoCard({ person, who }: { person: Person; who: 'bride' | 'groom' }) {
  const [flipped, setFlipped] = useState(false)
  const { t, s } = useLang()

  return (
    <figure className="couple-card" data-reveal={who === 'groom' ? 'left' : 'right'}>
      <button className="flip" onClick={() => setFlipped((f) => !f)} aria-pressed={flipped} aria-label={`${t(person.name)}: ${s.meet.about}`}>
        <m.div
          className="flip-inner"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 160, damping: 18 }}
        >
          <div className="flip-face arch">
            <Art src={person.photo} alt={t(person.fullName)}>
              <CoupleArt crop={who} />
            </Art>
            <span className="tap-hint">{s.meet.tap}</span>
          </div>
          <div className="flip-face flip-back arch">
            <span className="eyebrow">{s.meet.about}</span>
            <p>{t(person.about)}</p>
          </div>
        </m.div>
      </button>
      <figcaption>
        <span className="eyebrow">{who === 'bride' ? s.meet.bride : s.meet.groom}</span>
        <span className="couple-name script">{t(person.name)}</span>
        <span className="couple-parents">{s.meet.parents(who, t(person.parents))}</span>
      </figcaption>
    </figure>
  )
}

export function MeetCouple() {
  const { s } = useLang()
  return (
    <section className="section meet">
      <div className="section-inner">
        <p className="eyebrow" data-reveal>
          {s.meet.eyebrow}
        </p>
        <h2 className="heading shimmer" data-reveal>
          {s.meet.heading}
        </h2>
        <div className="couple-grid">
          <PhotoCard person={wedding.groom} who="groom" />
          <PhotoCard person={wedding.bride} who="bride" />
        </div>
      </div>
    </section>
  )
}
