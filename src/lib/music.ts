import { useSyncExternalStore } from 'react'
import { wedding } from '../data/wedding'

type State = { playing: boolean; available: boolean }

let state: State = { playing: false, available: true }
const listeners = new Set<() => void>()
const set = (next: Partial<State>) => {
  state = { ...state, ...next }
  listeners.forEach((l) => l())
}

let audio: HTMLAudioElement | null = null
let fadeId = 0
/** Overall level, animated by fadeTo (start / pause) */
let gain = 0
let envRaf = 0

/** Fade in at the start of each loop and out before its end, so the cut never clicks */
const EDGE_IN = 1.2
const EDGE_OUT = 1.8
function edgeEnvelope(a: HTMLAudioElement) {
  const d = a.duration
  if (!isFinite(d) || d <= EDGE_IN + EDGE_OUT) return 1
  const t = a.currentTime
  return Math.min(1, t / EDGE_IN, (d - t) / EDGE_OUT)
}

/** Keeps audio.volume = gain × loop envelope while playing */
function runEnvelope() {
  cancelAnimationFrame(envRaf)
  const step = () => {
    if (!audio || audio.paused) return
    audio.volume = Math.max(0, Math.min(1, gain * edgeEnvelope(audio)))
    envRaf = requestAnimationFrame(step)
  }
  envRaf = requestAnimationFrame(step)
}

function getAudio() {
  if (!audio) {
    audio = new Audio(wedding.music.src)
    audio.loop = true
    audio.preload = 'none'
    audio.volume = 0
    audio.addEventListener('error', () => set({ available: false, playing: false }))
    audio.addEventListener('play', () => {
      set({ playing: true })
      runEnvelope()
    })
    audio.addEventListener('pause', () => set({ playing: false }))
  }
  return audio
}

function fadeTo(target: number, ms: number, done?: () => void) {
  const id = ++fadeId
  const from = gain
  const t0 = performance.now()
  const step = (now: number) => {
    if (id !== fadeId) return
    const p = Math.min(1, (now - t0) / ms)
    gain = from + (target - from) * p
    if (p < 1) requestAnimationFrame(step)
    else done?.()
  }
  requestAnimationFrame(step)
}

/** Must be called from a user gesture (tap) — browser autoplay rules */
export function playMusic() {
  if (!state.available) return
  const a = getAudio()
  a.play()
    .then(() => fadeTo(wedding.music.volume, 2500))
    .catch(() => set({ playing: false }))
}

/**
 * Start the music as early as the browser allows: right away if autoplay is permitted,
 * otherwise on the guest's very first touch, click or key press anywhere on the page.
 */
export function startMusicEarly() {
  if (!state.available) return
  const events = ['pointerdown', 'touchstart', 'keydown'] as const
  const onFirst = () => {
    events.forEach((e) => document.removeEventListener(e, onFirst, true))
    if (!state.playing) playMusic()
  }
  events.forEach((e) => document.addEventListener(e, onFirst, { capture: true, passive: true }))
  getAudio()
    .play()
    .then(() => {
      events.forEach((e) => document.removeEventListener(e, onFirst, true))
      fadeTo(wedding.music.volume, 2500)
    })
    .catch(() => {
      // autoplay blocked (normal): wait for the first touch
    })
}

export function pauseMusic() {
  if (!audio) return
  fadeTo(0, 500, () => audio?.pause())
}

export function toggleMusic() {
  if (state.playing) pauseMusic()
  else playMusic()
}

// Pause when the guest switches apps; resume if it was playing
let resumeOnShow = false
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (!audio) return
    if (document.hidden) {
      resumeOnShow = state.playing
      audio.pause()
    } else if (resumeOnShow) {
      audio.play().catch(() => {})
    }
  })
}

export function useMusic() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => state,
  )
}
