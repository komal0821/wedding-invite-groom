// canvas-confetti is only needed after a tap, so it's loaded on demand
const load = () => import('canvas-confetti').then((m) => m.default)

const colors = ['#b8955a', '#dcc59a', '#f3e9d2', '#e3c1c1', '#9e4a5a', '#fbf7ef']

/** Small burst from an element (e.g. the hashtag pill) */
export async function burstFrom(el: Element) {
  const confetti = await load()
  const r = el.getBoundingClientRect()
  confetti({
    particleCount: 45,
    spread: 70,
    startVelocity: 28,
    gravity: 0.9,
    scalar: 0.8,
    ticks: 140,
    colors,
    origin: { x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height / 2) / innerHeight },
    disableForReducedMotion: true,
  })
}

/** Full-screen celebration (RSVP sent) */
export async function celebrate() {
  const confetti = await load()
  const end = performance.now() + 1800
  const shoot = () => {
    confetti({ particleCount: 6, angle: 60, spread: 60, origin: { x: 0, y: 0.75 }, colors, disableForReducedMotion: true })
    confetti({ particleCount: 6, angle: 120, spread: 60, origin: { x: 1, y: 0.75 }, colors, disableForReducedMotion: true })
    if (performance.now() < end) requestAnimationFrame(shoot)
  }
  confetti({ particleCount: 120, spread: 100, startVelocity: 40, origin: { y: 0.55 }, colors, scalar: 1.1, disableForReducedMotion: true })
  shoot()
}

/** Warm the chunk up when the guest is near a section that uses it */
export const preloadConfetti = () => void load()
