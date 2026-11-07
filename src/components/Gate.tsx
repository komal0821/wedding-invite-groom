import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { wedding, type Lang } from '../data/wedding'
import { gsap, REDUCED } from '../lib/motion'
import { playMusic } from '../lib/music'
import { guestGreeting, guestName } from '../lib/guest'
import { hasLangChoice, setLang, useLang } from '../lib/lang'
import { resolveImage } from './Art'
import { DivineUnion, MEET } from './art/DivineArt'
import { Sparkles } from './Sparkles'

interface Props {
  /** Fired as the light fills the screen — start petals, hero, etc. */
  onOpen: () => void
  /** Fired once the gate has fully faded out */
  onDone: () => void
}

export function Gate({ onOpen, onDone }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [opening, setOpening] = useState(false)
  const { lang, s } = useLang()
  const remembered = hasLangChoice()
  const { contextSafe } = useGSAP({ scope: ref })
  // A painting in public/images/gate-art.* replaces the drawn hands
  const painting = resolveImage(wedding.images.gateArt)
  const wide = resolveImage(wedding.images.gateArtWide)
  const [fx, fy] = wedding.images.gateArtFocus
  const [wx, wy] = wide ? wedding.images.gateArtWideFocus : [fx, fy]
  const focus = { '--fx': `${fx}%`, '--fy': `${fy}%`, '--wx': `${wx}%`, '--wy': `${wy}%` } as React.CSSProperties

  useGSAP(
    () => {
      if (REDUCED) return
      gsap.from('.gate-reveal', { opacity: 0, y: 18, duration: 1.1, stagger: 0.15, ease: 'power3.out', delay: 0.2 })
      // "Finally it's happening" is written out left to right, as if by a pen
      gsap
        .timeline({ delay: 0.6 })
        .to('.pen-wipe', { attr: { width: 360 }, duration: 2.6, ease: 'power1.inOut' }, 0)
        .to('.gate-finally text', { strokeDashoffset: 0, duration: 2.6, ease: 'power1.inOut' }, 0)
        .to('.gate-finally text', { fillOpacity: 1, strokeOpacity: 0.25, duration: 0.9 }, 1.9)
      if (painting) {
        // slow cinematic settle, then a soft divine light pulses where the hands meet
        gsap.fromTo('.gate-painting', { scale: 1.12, opacity: 0 }, { scale: 1.02, opacity: 1, duration: 6, ease: 'power2.out' })
        gsap.fromTo('.painting-glow', { opacity: 0, scale: 0.4 }, { opacity: 0.85, scale: 1, duration: 1.2, delay: 3.2, ease: 'power2.out' })
        gsap.to('.painting-glow', { opacity: 0.45, scale: 1.25, duration: 1.6, delay: 4.4, ease: 'sine.inOut', repeat: -1, yoyo: true })
        return
      }
      // the two hands drift in from either side and almost touch; light blooms between them
      gsap.set('.union-burst, .union-glow', { opacity: 0, scale: 0, svgOrigin: '0 0' })
      gsap
        .timeline({ delay: 0.3 })
        .fromTo('.divine', { scale: 1 }, { scale: 1.02, duration: 6, ease: 'none' }, 0)
        .from('.big-mandala', { opacity: 0, scale: 0.85, svgOrigin: `${MEET[0]} ${MEET[1]}`, duration: 2.4, ease: 'power2.out' }, 0)
        .fromTo('.hand-shiva', { x: -230, opacity: 0 }, { x: 0, opacity: 1, duration: 4, ease: 'power2.out' }, 0)
        .fromTo('.hand-bride', { x: 230, opacity: 0 }, { x: 0, opacity: 1, duration: 4, ease: 'power2.out' }, 0)
        .to('.union-burst', { opacity: 1, scale: 2, duration: 0.45, ease: 'power2.out' }, 3.4)
        .to('.union-burst', { opacity: 0, scale: 2.6, duration: 0.8, ease: 'power1.in' }, 3.9)
        .to('.union-glow', { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' }, 3.6)
        .to('.union-glow', { scale: 1.25, opacity: 0.75, duration: 1.4, ease: 'sine.inOut', repeat: -1, yoyo: true }, 4.2)
    },
    { scope: ref },
  )

  const open = contextSafe((choice?: Lang) => {
    if (opening) return
    if (choice) setLang(choice)
    setOpening(true)
    playMusic() // inside the tap handler, so the browser allows audio

    if (REDUCED) {
      onOpen()
      gsap.to(ref.current, { opacity: 0, duration: 0.5, onComplete: onDone })
      return
    }

    if (painting) {
      // simple and calm: words fade away, the painting drifts closer and dissolves into the invitation
      gsap.killTweensOf('.painting-glow, .gate-painting')
      gsap
        .timeline({ onComplete: onDone })
        .to('.gate-cta, .gate-copy, .gate-finally', { opacity: 0, y: 10, duration: 0.5, ease: 'power2.in' }, 0)
        .to('.painting-glow', { opacity: 0, duration: 0.5 }, 0)
        .to('.gate-painting', { scale: 1.08, opacity: 1, duration: 1.8, ease: 'power1.inOut' }, 0)
        .call(onOpen, undefined, 0.6)
        .to(ref.current, { opacity: 0, duration: 1.1, ease: 'power1.inOut' }, 0.7)
      return
    }

    gsap
      .timeline({ onComplete: onDone })
      .to('.gate-cta, .gate-copy, .gate-finally', { opacity: 0, y: 12, duration: 0.45, ease: 'power2.in' })
      // the light between the hands grows until it fills the screen
      .to('.hand-shiva, .hand-bride', { x: 0, opacity: 1, duration: 0.5, ease: 'power2.out', overwrite: true }, 0)
      .to('.gate-light', { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' }, 0.3)
      .to('.gate-stage', { scale: 1.25, duration: 1.8, ease: 'power2.in' }, 0.5)
      .to('.gate-light', { scale: 9, duration: 1.3, ease: 'power2.in' }, 0.8)
      .call(onOpen, undefined, 1.5)
      .to(ref.current, { opacity: 0, duration: 0.8, ease: 'power1.inOut' }, 1.9)
  })

  return (
    <div ref={ref} className={`gate ${painting ? 'is-painted' : ''}`} style={painting ? focus : undefined}>
      {painting ? (
        <>
          <picture>
            {wide && <source media="(min-aspect-ratio: 1/1)" srcSet={wide} />}
            <img className="gate-painting" src={painting} alt="" {...{ fetchpriority: 'high' }} />
          </picture>
          <span className="painting-glow" aria-hidden />
          <Sparkles count={14} color="#f6e3a1" />
          <div className="gate-veil" aria-hidden />
        </>
      ) : (
        <div className="gate-pattern" aria-hidden />
      )}

      <svg className="gate-finally" viewBox="0 0 360 80" role="img" aria-label={s.gate.finally}>
        <defs>
          <clipPath id="penWipe">
            <rect className="pen-wipe" x="0" y="0" width={REDUCED ? 360 : 0} height="80" />
          </clipPath>
        </defs>
        <text x="180" y="54" textAnchor="middle" clipPath="url(#penWipe)">
          {s.gate.finally}
        </text>
      </svg>

      <div className="gate-copy">
        <p className="gate-reveal gate-shubh">॥ शुभ विवाह ॥</p>
        <p className="gate-reveal gate-padharo">पधारो म्हारे देस</p>
        <p className="gate-reveal gate-greeting">{s.gate.title}</p>
        <p className="gate-reveal gate-sub">{guestName() ? guestGreeting(lang) : s.gate.invited}</p>
      </div>

      <button className="gate-stage" onClick={() => open()} aria-label={s.gate.open} disabled={opening}>
        {!painting && <DivineUnion />}
        {!painting && (
          <span className="gate-light" aria-hidden style={{ left: `${(MEET[0] / 300) * 100}%`, top: `${(MEET[1] / 400) * 100}%` }} />
        )}
      </button>

      <div className="gate-cta gate-reveal">
        <p className="gate-choose">Choose language · भाषा चुनें</p>
        <div className="lang-buttons">
          <button
            className={`lang-btn ${remembered && lang === 'en' ? 'is-last' : ''}`}
            onClick={() => open('en')}
            disabled={opening}
          >
            English
          </button>
          <button
            className={`lang-btn lang-btn-hi ${remembered && lang === 'hi' ? 'is-last' : ''}`}
            onClick={() => open('hi')}
            disabled={opening}
            lang="hi"
          >
            हिन्दी
          </button>
        </div>
      </div>
    </div>
  )
}
