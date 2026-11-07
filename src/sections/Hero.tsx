import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { wedding } from '../data/wedding'
import { gsap, REDUCED } from '../lib/motion'
import { longDate } from '../lib/dates'
import { Art, resolveImage } from '../components/Art'
import { Ganesh } from '../components/art/Ornaments'
import { Chhatri, FlowerBed, GardenTree, Peacock, Vines } from '../components/art/GardenArt'
import { Sparkles } from '../components/Sparkles'
import { useLang } from '../lib/lang'

/**
 * The invitation itself, in a palace garden: Ganesh, "Shree Ganeshay Namah",
 * the opening lines, then bride and groom with their parents.
 */
export function Hero({ play }: { play: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const { lang, t, s } = useLang()
  const { bride, groom } = wedding
  const h = s.hero
  // A painted background (public/images/hero-bg.*) replaces the drawn garden
  const painted = !!resolveImage(wedding.images.heroBg)

  // Parallax: the garden drifts at different speeds as the page scrolls away
  useGSAP(
    () => {
      if (REDUCED) return
      const st = { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('.garden-vines', { yPercent: -18, ease: 'none', scrollTrigger: st })
      gsap.to('.garden-tree', { yPercent: 10, ease: 'none', scrollTrigger: st })
      gsap.to('.garden-chhatri', { yPercent: 8, ease: 'none', scrollTrigger: st })
      gsap.to('.hp-vine', { yPercent: -16, ease: 'none', scrollTrigger: st })
      gsap.to('.hero-bg', { yPercent: 6, ease: 'none', scrollTrigger: st })
      gsap.to('.iv-card', { yPercent: 12, ease: 'none', scrollTrigger: st })
    },
    { scope: ref },
  )

  // Intro, once the gate opens
  useGSAP(
    () => {
      if (!play || REDUCED) return
      gsap
        .timeline({ delay: 0.15 })
        .from('.hero-bg', { scale: 1.08, duration: 2.4, ease: 'power2.out' }, 0)
        // painted scene: the picture clears out of a soft haze, vines unfurl, the panorama rises
        .from('.is-painted .hero-bg', { opacity: 0, filter: 'blur(10px)', duration: 2, ease: 'power2.out' }, 0)
        .fromTo('.hp-vine', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 2, ease: 'power2.inOut' }, 0.2)
        .from('.hp-strip', { yPercent: 30, opacity: 0, duration: 1.6, ease: 'power3.out' }, 0.1)
        .from('.garden-vines', { yPercent: -30, opacity: 0, duration: 1.6, ease: 'power3.out' }, 0)
        .from('.garden-tree', { xPercent: -40, opacity: 0, duration: 1.6, ease: 'power3.out' }, 0.1)
        .from('.garden-chhatri', { xPercent: 40, opacity: 0, duration: 1.6, ease: 'power3.out' }, 0.1)
        .from('.garden-bed', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'power3.out' }, 0.2)
        .from('.iv-ganesh', { opacity: 0, scale: 0.8, y: -10, duration: 1, ease: 'power2.out' }, 0.4)
        .from('.iv-ganesh [pathLength]', { strokeDashoffset: 1, duration: 1.8, stagger: 0.02, ease: 'power2.inOut' }, 0.4)
        // the painted Ganesh motif appears from the top down, as if being drawn
        .fromTo('.iv-ganesh .art-img', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.8, ease: 'power1.inOut' }, 0.4)
        .from('.iv-line', { opacity: 0, y: 14, duration: 0.8, stagger: 0.22, ease: 'power2.out' }, 1.1)
        .from('.iv-name', { opacity: 0, y: 12, letterSpacing: '0.45em', duration: 1.3, stagger: 0.9, ease: 'power3.out' }, 1.8)
        .from('.iv-amp', { opacity: 0, scale: 0.4, duration: 0.8, ease: 'back.out(2)' }, 2.3)
        .from('.iv-parents', { opacity: 0, y: 8, duration: 0.8, stagger: 0.9, ease: 'power2.out' }, 2.3)
        .from('.iv-date, .scroll-cue', { opacity: 0, y: 10, duration: 0.9, stagger: 0.15, ease: 'power2.out' }, 3.6)
    },
    { scope: ref, dependencies: [play] },
  )

  return (
    <section ref={ref} className={`hero ${painted ? 'is-painted' : ''}`} aria-label={`${t(bride.name)} & ${t(groom.name)}`}>
      <div className="hero-bg" aria-hidden>
        <Art src={wedding.images.heroBg} eager>
          {null}
        </Art>
      </div>

      {painted && (
        <div className="hero-paint" aria-hidden>
          <img className="hp-vine hp-vine-l" src="/images/hero-vine-l.webp" alt="" />
          <img className="hp-vine hp-vine-r" src="/images/hero-vine-r.webp" alt="" />
          <img className="hp-strip" src="/images/hero-strip.webp" alt="" />
          <span className="hp-mist" />
          <span className="hp-sheen" />
        </div>
      )}

      {!painted && (
        <div className="garden" aria-hidden>
          <div className="garden-vines">
            <div className="garden-vine-l">
              <Vines />
            </div>
            <div className="garden-vine-r">
              <Vines />
            </div>
          </div>
          <div className="garden-tree">
            <GardenTree />
          </div>
          <div className="garden-chhatri">
            <Chhatri />
            <div className="garden-peacock">
              <Peacock />
            </div>
          </div>
          <div className="garden-bed">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <FlowerBed key={i} />
            ))}
          </div>
        </div>
      )}

      <div className="iv-card">
        <div className="iv-ganesh">
          <Art src={wedding.images.ganesh}>
            <Ganesh />
          </Art>
          <Sparkles count={5} color="#d9b871" />
        </div>
        <p className="iv-line iv-shree">{h.ganesh}</p>
        <p className="iv-line iv-opening">{h.opening}</p>
        <p className="iv-line iv-request">{h.invite}</p>

        <h1 className="iv-names">
          <span className="iv-name">{t(bride.name)}</span>
          {t(bride.grandparents) && (
            <span className="iv-parents iv-grand">
              {h.granddaughterOf} {t(bride.grandparents)}
            </span>
          )}
          <span className="iv-parents">
            {h.daughterOf} {t(bride.parents)}
          </span>
          <span className="iv-amp">&amp;</span>
          <span className="iv-name">{t(groom.name)}</span>
          {t(groom.grandparents) && (
            <span className="iv-parents iv-grand">
              {h.grandsonOf} {t(groom.grandparents)}
            </span>
          )}
          <span className="iv-parents">
            {h.sonOf} {t(groom.parents)}
          </span>
        </h1>
        <p className="iv-date">{longDate(wedding.weddingDate, lang)}</p>
      </div>

      <div className="scroll-cue" aria-hidden>
        <span>{h.scroll}</span>
        <i />
      </div>
    </section>
  )
}
