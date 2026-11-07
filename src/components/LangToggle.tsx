import { AnimatePresence, m } from 'framer-motion'
import { setLang, useLang } from '../lib/lang'
import { ScrollTrigger } from '../lib/motion'

/** Floating pill (top-right) to switch English ⇄ हिन्दी at any time */
export function LangToggle({ visible }: { visible: boolean }) {
  const { lang, s } = useLang()
  const toggle = () => {
    setLang(lang === 'en' ? 'hi' : 'en')
    // Text length changes between languages, so recompute scroll positions
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }
  return (
    <AnimatePresence>
      {visible && (
        <m.button
          className="lang-toggle"
          onClick={toggle}
          lang={lang === 'en' ? 'hi' : 'en'}
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -40, opacity: 0 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 380, damping: 26, delay: 0.8 }}
        >
          <span className="lang-toggle-icon" aria-hidden>
            {lang === 'en' ? 'अ' : 'A'}
          </span>
          {s.langToggle}
        </m.button>
      )}
    </AnimatePresence>
  )
}
