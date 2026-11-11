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

/**
 * Fade in at the start of each loop and out before its end, so the cut never clicks.
 * song.mp3 begins with a short lead-in (LEAD seconds) that primes stricter Android
 * decoders; it stays silent, so the music is heard from the chosen start point.
 */
const LEAD = 0.5
const EDGE_IN = 1.2
const EDGE_OUT = 1.8
function edgeEnvelope(a: HTMLAudioElement) {
  const d = a.duration
  if (!isFinite(d) || d <= LEAD + EDGE_IN + EDGE_OUT) return 1
  const t = a.currentTime
  return Math.max(0, Math.min(1, (t - LEAD) / EDGE_IN, (d - t) / EDGE_OUT))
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
    // A failed load is never final: drop this element so the next tap builds a fresh one
    audio.addEventListener('error', () => {
      audio = null
      starting = false
      set({ playing: false })
    })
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

let starting = false

/** Must be called from a user gesture (tap) — browser autoplay rules */
export function playMusic() {
  if (!state.available || starting) return
  const a = getAudio()
  if (!a.paused) {
    fadeTo(wedding.music.volume, 1500)
    return
  }
  starting = true
  // never let a stalled load block later taps
  const unblock = setTimeout(() => (starting = false), 8000)
  a.play()
    .then(() => fadeTo(wedding.music.volume, 2500))
    .catch(() => set({ playing: !a.paused }))
    .finally(() => {
      clearTimeout(unblock)
      starting = false
    })
}

/**
 * Start the music on the guest's first completed tap, click or key press anywhere on the
 * page. Phones only allow sound from a *finished* tap (touchend / click), never from
 * touchstart, so we listen for those and keep retrying on every tap until it really plays.
 * (No attempt on page load: a blocked autoplay can spoil the load on some Android browsers.)
 */
const UNLOCK_EVENTS = ['touchend', 'pointerup', 'click', 'keydown'] as const
let unlocking = false

function onUnlockGesture() {
  if (userPaused || (audio && !audio.paused)) return stopUnlocking()
  playMusic()
}
function stopUnlocking() {
  if (!unlocking) return
  unlocking = false
  UNLOCK_EVENTS.forEach((e) => document.removeEventListener(e, onUnlockGesture, true))
}

export function startMusicEarly() {
  if (!state.available || unlocking) return
  unlocking = true
  UNLOCK_EVENTS.forEach((e) => document.addEventListener(e, onUnlockGesture, { capture: true, passive: true }))
}

/** Set when the guest pauses with the music button, so a later tap doesn't restart it */
let userPaused = false

export function pauseMusic() {
  if (!audio) return
  fadeTo(0, 500, () => audio?.pause())
}

export function toggleMusic() {
  if (state.playing) {
    userPaused = true
    pauseMusic()
  } else {
    userPaused = false
    playMusic()
  }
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
