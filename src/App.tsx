import { useEffect, useState } from 'react'
import { LazyMotion } from 'framer-motion'
import { preloadConfetti } from './lib/confetti'
import { initReveals, initSmoothScroll, lockScroll, REDUCED, ScrollTrigger } from './lib/motion'
import { startMusicEarly } from './lib/music'
import { Gate } from './components/Gate'
import { Petals } from './components/Petals'
import { ScrollProgress } from './components/ScrollProgress'
import { MusicToggle } from './components/MusicToggle'
import { Toast } from './components/Toast'
import { LangToggle } from './components/LangToggle'
import { Hero } from './sections/Hero'
import { SaveTheDate } from './sections/SaveTheDate'
import { MeetCouple } from './sections/MeetCouple'
import { Story } from './sections/Story'
import { Events } from './sections/Events'
import { MandapReveal } from './sections/MandapReveal'
import { Hashtag } from './sections/Hashtag'
import { Rsvp } from './sections/Rsvp'
import { Contacts } from './sections/Contacts'
import { Countdown } from './sections/Countdown'
import { Footer } from './sections/Footer'

const motionFeatures = () => import('./lib/motionFeatures').then((m) => m.default)

export function App() {
  const [opened, setOpened] = useState(false)
  const [gateGone, setGateGone] = useState(false)

  useEffect(() => {
    if (!REDUCED) document.documentElement.classList.add('motion')
    window.scrollTo(0, 0)
    initSmoothScroll()
    lockScroll(true)
    initReveals()
    startMusicEarly()
    // Load the on-demand chunks once the first paint is done
    const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 1500))
    idle(() => preloadConfetti())
    // Fonts change text metrics → recompute trigger positions once loaded
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  const handleDone = () => {
    setGateGone(true)
    lockScroll(false)
    ScrollTrigger.refresh()
  }

  return (
    <LazyMotion features={motionFeatures} strict>
      <ScrollProgress />
      <Petals active={opened} />
      {!gateGone && <Gate onOpen={() => setOpened(true)} onDone={handleDone} />}

      <main aria-hidden={!gateGone}>
        <Hero play={opened} />
        <SaveTheDate />
        <MeetCouple />
        <Story />
        <Events />
        <MandapReveal />
        <Hashtag />
        <Rsvp />
        <Contacts />
        <Countdown />
        <Footer />
      </main>

      <LangToggle visible={opened} />
      <MusicToggle visible={opened} />
      <Toast />
    </LazyMotion>
  )
}
