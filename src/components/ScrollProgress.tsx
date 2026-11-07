import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/motion'

/** Thin gold line at the top showing how far the guest has scrolled */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    gsap.to(ref.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { trigger: document.documentElement, start: 0, end: 'max', scrub: 0.3 },
    })
  })
  return <div ref={ref} className="scroll-progress" aria-hidden />
}
