import { useSyncExternalStore } from 'react'

type Toast = { id: number; message: string } | null

let current: Toast = null
let timer = 0
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())

export function showToast(message: string, ms = 2200) {
  current = { id: Date.now(), message }
  emit()
  clearTimeout(timer)
  timer = window.setTimeout(() => {
    current = null
    emit()
  }, ms)
}

export const useToast = () =>
  useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => current,
  )
