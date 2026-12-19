import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { wedding, type WeddingEvent } from '../data/wedding'
import { gsap, REDUCED } from '../lib/motion'
import { dayNum, eventTime, longDate, monthShort } from '../lib/dates'
import { useLang } from '../lib/lang'
import { downloadIcs, googleCalendarUrl } from '../lib/ics'
import { showToast } from '../lib/toast'
import { EventDeco } from '../components/art/EventArt'
import { CalendarIcon, ClockIcon, PinIcon } from '../components/Icons'
import { Sparkles } from '../components/Sparkles'

function EventCard({ ev }: { ev: WeddingEvent }) {
  const { lang, t, s } = useLang()
  const addToCalendar = () => {
    downloadIcs(ev, lang)
    showToast(s.events.downloaded)
  }
  return (
    <article className={`event-card theme-${ev.theme}`}>
      <div className="event-deco">
        <EventDeco theme={ev.theme} />
      </div>
      <Sparkles count={6} />
      <div className="event-body">
        <div className="event-head">
          <div className="event-datebox" aria-hidden>
            <b>{dayNum(ev.start)}</b>
            <span>{monthShort(ev.start, lang)}</span>
          </div>
          <div>
            <h3 className="event-name script">{t(ev.name)}</h3>
            <p className="event-tagline">{t(ev.tagline)}</p>
          </div>
        </div>
        <ul className="event-info">
          <li>
            <CalendarIcon />
            {longDate(ev.start, lang)}
          </li>
          {ev.scheduleNote && (
            <li>
              <ClockIcon />
              <span>{t(ev.scheduleNote).split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}</span>
            </li>
          )}
          {!ev.hideTime && (
            <li>
              <ClockIcon />
              {eventTime(ev, lang)}
            </li>
          )}
          <li>
            <PinIcon />
            <span>
              <strong>{t(ev.venue)}</strong>
              <br />
              {t(ev.address)}
            </span>
          </li>
        </ul>
        {ev.dressCode && (
          <p className="event-dress">
            {s.events.dress} · {t(ev.dressCode)}
          </p>
        )}
        <div className="event-actions">
          <a className="btn btn-event" href={ev.mapUrl} target="_blank" rel="noopener noreferrer">
            <PinIcon /> {s.events.directions}
          </a>
          <button className="btn btn-event-ghost" onClick={addToCalendar}>
            <CalendarIcon /> {s.events.calendar}
          </button>
        </div>
        <a className="event-gcal" href={googleCalendarUrl(ev, lang)} target="_blank" rel="noopener noreferrer">
          {s.events.gcal}
        </a>
      </div>
    </article>
  )
}

/** Node pops, card swings in, then its decoration and details appear one by one */
function revealCard(item: HTMLElement, from: gsap.TweenVars, scrollTrigger: ScrollTrigger.Vars, delay = 0) {
  const q = gsap.utils.selector(item)
  gsap
    .timeline({ delay, scrollTrigger, defaults: { ease: 'power3.out' } })
    .from(q('.event-node'), { scale: 0, duration: 0.5, ease: 'back.out(3)' }, 0)
    .from(q('.event-card'), { opacity: 0, ...from, duration: 1, transformPerspective: 1000 }, 0.1)
    .from(q('.event-deco'), { opacity: 0, y: -24, duration: 0.8 }, 0.5)
    .from(q('.event-head > *, .event-info li, .event-dress, .event-actions, .event-gcal'), { opacity: 0, y: 14, duration: 0.5, stagger: 0.08 }, 0.6)
}

export function Events() {
  const ref = useRef<HTMLElement>(null)
  const { s } = useLang()
  const events = wedding.events

  useGSAP(
    () => {
      if (REDUCED) return
      const mm = gsap.matchMedia()

      // phones: the line grows down with the scroll, each card swings in from the right as it arrives
      mm.add('(max-width: 999px)', () => {
        gsap.fromTo(
          '.events-line',
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.events-stage', start: 'top 70%', end: 'bottom 70%', scrub: 0.5 } },
        )
        gsap.utils.toArray<HTMLElement>('.event-item').forEach((item) => {
          revealCard(item, { x: 60, rotationY: -28 }, { trigger: item, start: 'top 82%', once: true })
        })
      })

      // laptops: the line draws across, then the cards rise one after another
      mm.add('(min-width: 1000px)', () => {
        const st = { trigger: '.events-stage', start: 'top 75%', once: true }
        gsap.fromTo('.events-line', { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'power2.inOut', scrollTrigger: st })
        gsap.utils.toArray<HTMLElement>('.event-item').forEach((item, i) => {
          revealCard(item, { y: 80, rotationX: 22 }, st, 0.35 + i * 0.3)
        })
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="events">
      <div className="events-head">
        <p className="eyebrow">{s.events.eyebrow}</p>
        <h2 className="heading shimmer">{s.events.heading}</h2>
      </div>
      <div className="events-stage">
        <span className="events-line" aria-hidden />
        {events.map((ev) => (
          <div key={ev.id} className="event-item">
            <span className="event-node" aria-hidden />
            <EventCard ev={ev} />
          </div>
        ))}
      </div>
    </section>
  )
}
