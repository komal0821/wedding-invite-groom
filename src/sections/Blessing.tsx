import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { wedding } from '../data/wedding'
import { gsap, REDUCED } from '../lib/motion'
import { useLang } from '../lib/lang'
import { Art } from '../components/Art'
import { Divider } from '../components/Divider'
import { Ganesh, Mandala } from '../components/art/Ornaments'
import { Sparkles } from '../components/Sparkles'

export function Blessing() {
  const ref = useRef<HTMLElement>(null)
  const { t, s } = useLang()
  const { bride, groom } = wedding
  const b = s.blessing

  useGSAP(
    () => {
      if (REDUCED) return
      gsap
        .timeline({ scrollTrigger: { trigger: '.oval', start: 'top 75%', once: true } })
        .from('.oval', { opacity: 0, scale: 0.88, duration: 1.1, ease: 'power3.out' })
        .from('.ganesh [pathLength]', { strokeDashoffset: 1, duration: 1.8, stagger: 0.02, ease: 'power2.inOut' }, 0.3)
        .from('.om-line', { opacity: 0, y: 10, duration: 0.6 }, 1.2)
        .from('.shloka-line', { opacity: 0, y: 16, duration: 0.8, stagger: 0.45, ease: 'power2.out' }, 1.5)
        .from('.elders > *', { opacity: 0, y: 18, duration: 0.8, stagger: 0.15, ease: 'power2.out' }, 3.1)
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="section paper blessing">
      <Mandala className="blessing-mandala" />
      <div className="oval">
        <div className="ganesh-wrap">
          <Art src={wedding.images.ganesh}>
            <Ganesh />
          </Art>
          <Sparkles count={6} color="#dcc59a" />
        </div>
        <p className="om-line">॥ श्री गणेशाय नमः ॥</p>
        <div className="shloka" lang="sa">
          {wedding.shloka.map((line) => (
            <p key={line} className="shloka-line">
              {line}
            </p>
          ))}
        </div>
        <Divider />
        <div className="elders">
          <p className="eyebrow">{b.intro}</p>
          <p className="family-label">{b.groomParents}</p>
          <p className="family">{t(groom.parents)}</p>
          <span className="family-and script">{b.and}</span>
          <p className="family-label">{b.brideParents}</p>
          <p className="family">{t(bride.parents)}</p>
          {b.inviteBefore && <p className="lead invite-line">{b.inviteBefore}</p>}
          <p className="invite-names script shimmer">
            {t(groom.formalName)}
            <br />
            <span>{b.with}</span>
            <br />
            {t(bride.formalName)}
          </p>
          {b.inviteAfter && <p className="lead invite-line invite-after">{b.inviteAfter}</p>}
        </div>
      </div>
    </section>
  )
}
