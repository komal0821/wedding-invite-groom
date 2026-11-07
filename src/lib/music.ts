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

function getAudio() {
  if (!audio) {
    audio = new Audio(wedding.music.src)
    audio.loop = true
    audio.preload = 'none'
    audio.volume = 0
    audio.addEventListener('error', () => set({ available: false, playing: false }))
    audio.addEventListener('play', () => set({ playing: true }))
    audio.addEventListener('pause', () => set({ playing: false }))
  }
  return audio
}

function fadeTo(target: number, ms: number, done?: () => void) {
  const a = getAudio()
  const id = ++fadeId
  const from = a.volume
  const t0 = performance.now()
  const step = (now: number) => {
    if (id !== fadeId) return
    const p = Math.min(1, (now - t0) / ms)
    a.volume = from + (target - from) * p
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
