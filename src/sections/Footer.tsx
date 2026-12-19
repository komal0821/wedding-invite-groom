import { wedding } from '../data/wedding'
import { getLenis } from '../lib/motion'
import { Crest } from '../components/art/RajputArt'
import { Divider } from '../components/Divider'
import { useLang } from '../lib/lang'

export function Footer() {
  const { t, s } = useLang()
  const toTop = () => {
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(0, { duration: 2.2 })
    else window.scrollTo({ top: 0 })
  }

  return (
    <footer className="footer on-dark">
      <div className="footer-crest" data-reveal="zoom">
        <Crest initials={`${wedding.groom.name.en[0]}${wedding.bride.name.en[0]}`} />
      </div>
      <p className="footer-with" data-reveal>
        {s.footer.with}
      </p>
      <p className="footer-family script shimmer" data-reveal>
        {t(wedding.familySignoff)}
      </p>
      <Divider light />
      <p className="footer-tag">{wedding.hashtag}</p>
      <button className="footer-top" onClick={toTop}>
        {s.footer.top} ↑
      </button>
    </footer>
  )
}
