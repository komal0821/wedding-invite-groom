import { useRef } from 'react'
import { m } from 'framer-motion'
import { wedding } from '../data/wedding'
import { burstFrom } from '../lib/confetti'
import { showToast } from '../lib/toast'
import { CopyIcon } from '../components/Icons'
import { Sparkles } from '../components/Sparkles'
import { useLang } from '../lib/lang'

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Older Android WebViews (e.g. in-app browsers) lack the async clipboard API
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  }
}

export function Hashtag() {
  const pill = useRef<HTMLButtonElement>(null)
  const { s } = useLang()

  const copy = async () => {
    const ok = await copyText(wedding.hashtag)
    showToast(ok ? s.hashtag.copied : wedding.hashtag)
    if (pill.current) burstFrom(pill.current)
  }

  return (
    <section className="section paper hashtag">
      <div className="section-inner">
        <p className="eyebrow" data-reveal>
          {s.hashtag.eyebrow}
        </p>
        <h2 className="heading shimmer" data-reveal>
          {s.hashtag.heading}
        </h2>
        <p className="lead" data-reveal>
          {s.hashtag.lead}
        </p>
        <div className="pill-wrap" data-reveal="zoom">
          <m.button
            ref={pill}
            className="hashtag-pill"
            onClick={copy}
            whileTap={{ scale: 0.93 }}
            whileHover={{ scale: 1.03 }}
            aria-label={`Copy hashtag ${wedding.hashtag}`}
          >
            <span className="hashtag-text">{wedding.hashtag}</span>
            <CopyIcon />
          </m.button>
          <Sparkles count={8} color="#b8955a" />
        </div>
        <p className="pill-hint">{s.hashtag.hint}</p>
      </div>
    </section>
  )
}
