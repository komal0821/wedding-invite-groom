import { useEffect, useRef } from 'react'
import { IS_MOBILE, REDUCED } from '../lib/motion'

type Petal = {
  x: number
  y: number
  vy: number
  sway: number
  swaySpeed: number
  phase: number
  rot: number
  vr: number
  flip: number
  vf: number
  size: number
  sprite: number
}

// Rich enough to show on the light painted hero as well as on the maroon sections
const PALETTES = [
  ['#f9b9c3', '#e8768a', '#b8435a'], // pink rose
  ['#f2879a', '#d4405a', '#9c1f38'], // red rose
  ['#fde2e4', '#f1aab6', '#cf6f84'], // blush rose
  ['#ffd98a', '#f5a623', '#c9730f'], // marigold
]

/** Pre-render each petal colour once — drawImage is far cheaper than paths per frame */
function makeSprite([light, mid, dark]: string[], marigold: boolean) {
  const s = 48
  const c = document.createElement('canvas')
  c.width = c.height = s
  const g = c.getContext('2d')!
  g.translate(s / 2, s / 2)
  const grad = g.createLinearGradient(0, -s / 2, 0, s / 2)
  grad.addColorStop(0, light)
  grad.addColorStop(0.55, mid)
  grad.addColorStop(1, dark)
  g.fillStyle = grad
  g.beginPath()
  if (marigold) {
    // ruffled, wider petal
    g.moveTo(0, 20)
    g.bezierCurveTo(-18, 10, -16, -12, -8, -18)
    g.quadraticCurveTo(-4, -14, 0, -20)
    g.quadraticCurveTo(4, -14, 8, -18)
    g.bezierCurveTo(16, -12, 18, 10, 0, 20)
  } else {
    // rose petal: teardrop with a notch
    g.moveTo(0, 21)
    g.bezierCurveTo(-20, 8, -15, -18, -4, -19)
    g.quadraticCurveTo(0, -14, 4, -19)
    g.bezierCurveTo(15, -18, 20, 8, 0, 21)
  }
  g.fill()
  g.strokeStyle = 'rgba(255,255,255,0.35)'
  g.lineWidth = 1
  g.beginPath()
  g.moveTo(0, 17)
  g.quadraticCurveTo(-2, 0, 0, -14)
  g.stroke()
  return c
}

/** Falling rose + marigold petals over the whole page */
export function Petals({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!active || REDUCED) return
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const sprites = PALETTES.map((p, i) => makeSprite(p, i === 3))
    const count = IS_MOBILE ? 22 : 36
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
    }
    resize()

    const spawn = (p: Partial<Petal> = {}): Petal => ({
      x: Math.random() * w,
      y: -30 - Math.random() * h * 0.3,
      vy: 0.5 + Math.random() * 0.9,
      sway: 14 + Math.random() * 30,
      swaySpeed: 0.006 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.03,
      flip: Math.random() * Math.PI,
      vf: 0.02 + Math.random() * 0.04,
      size: 0.32 + Math.random() * 0.4,
      sprite: Math.floor(Math.random() * sprites.length),
      ...p,
    })

    // First wave bursts out from the gate, then petals fall continuously
    const petals = Array.from({ length: count }, () => spawn({ y: Math.random() * h * 0.9 - h * 0.2 }))

    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(3, (now - last) / 16.67)
      last = now
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i]
        p.phase += p.swaySpeed * dt
        p.y += p.vy * dt
        p.rot += p.vr * dt
        p.flip += p.vf * dt
        if (p.y > h + 30) petals[i] = spawn()
        const x = p.x + Math.sin(p.phase) * p.sway
        const sx = Math.cos(p.flip) // 3D tumble
        const cos = Math.cos(p.rot) * p.size
        const sin = Math.sin(p.rot) * p.size
        ctx.setTransform(cos * sx * dpr, sin * sx * dpr, -sin * dpr, cos * dpr, x * dpr, p.y * dpr)
        ctx.globalAlpha = 0.85
        ctx.drawImage(sprites[p.sprite], -24, -24)
      }
      raf = requestAnimationFrame(tick)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      last = performance.now()
      raf = requestAnimationFrame(tick)
    }
    const onVis = () => (document.hidden ? cancelAnimationFrame(raf) : start())

    start()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [active])

  if (REDUCED) return null
  return <canvas ref={ref} className="petals" aria-hidden />
}
