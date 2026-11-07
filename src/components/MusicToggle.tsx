import { AnimatePresence, m } from 'framer-motion'
import { toggleMusic, useMusic } from '../lib/music'
import { useLang } from '../lib/lang'

/** Floating bottom-right button with equaliser bars while music plays */
export function MusicToggle({ visible }: { visible: boolean }) {
  const { playing, available } = useMusic()
  const { s } = useLang()
  return (
    <AnimatePresence>
      {visible && available && (
        <m.button
          className={`music-toggle ${playing ? 'is-playing' : ''}`}
          onClick={toggleMusic}
          aria-label={playing ? s.music.pause : s.music.play}
          aria-pressed={playing}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileTap={{ scale: 0.88 }}
          transition={{ type: 'spring', stiffness: 380, damping: 22, delay: 0.6 }}
        >
          <span className="eq" aria-hidden>
            <i />
            <i />
            <i />
            <i />
          </span>
          {!playing && (
            <svg className="music-off" viewBox="0 0 24 24" aria-hidden>
              <path d="M4 4l16 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </m.button>
      )}
    </AnimatePresence>
  )
}
