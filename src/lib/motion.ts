import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)
// Optional layers (e.g. the couple art) may not exist yet
gsap.config({ nullTargetWarn: false })

/** Evaluated once — honouring the OS "reduce motion" setting */
export const REDUCED =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const IS_MOBILE = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches

let lenis: Lenis | null = null

export function initSmoothScroll() {
  if (REDUCED || lenis) return lenis
  // Touch devices keep native momentum scrolling (best perf on Android);
  // wheel/trackpad gets Lenis smoothing.
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis?.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
  return lenis
}

export const getLenis = () => lenis

export function lockScroll(locked: boolean) {
  document.documentElement.classList.toggle('is-locked', locked)
  if (locked) lenis?.stop()
  else lenis?.start()
}

/**
 * Generic "animate in on scroll" for any element with data-reveal.
 * Values: up (default) · left · right · zoom · fade
 */
export function initReveals() {
  if (REDUCED) return
  const from: Record<string, gsap.TweenVars> = {
    up: { y: 36 },
    left: { x: -50 },
    right: { x: 50 },
    zoom: { scale: 0.85 },
    fade: {},
  }
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (els) =>
      els.forEach((el, i) => {
        const kind = (el as HTMLElement).dataset.reveal || 'up'
        gsap.fromTo(
          el,
          { opacity: 0, ...(from[kind] ?? from.up) },
          { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.9, delay: i * 0.08, ease: 'power3.out' },
        )
      }),
  })
}

export { gsap, ScrollTrigger }
