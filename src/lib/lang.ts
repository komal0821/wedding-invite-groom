import { useSyncExternalStore } from 'react'
import type { Lang, T } from '../data/wedding'
import { strings, type Strings } from '../data/strings'

const KEY = 'invite-lang'

/** ?lang=hi in the link wins, then the guest's last choice, then English */
function initial(): Lang {
  const param = new URLSearchParams(window.location.search).get('lang')
  if (param === 'hi' || param === 'en') return param
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'hi' || saved === 'en') return saved
  } catch {}
  return 'en'
}

let lang: Lang = initial()
const listeners = new Set<() => void>()

function apply() {
  document.documentElement.lang = lang
  document.documentElement.classList.toggle('lang-hi', lang === 'hi')
}
apply()

export function setLang(next: Lang) {
  if (next === lang) return
  lang = next
  try {
    localStorage.setItem(KEY, next)
  } catch {}
  apply()
  listeners.forEach((l) => l())
}

export const getLang = () => lang

export const hasLangChoice = () => {
  if (new URLSearchParams(window.location.search).get('lang')) return true
  try {
    return !!localStorage.getItem(KEY)
  } catch {
    return false
  }
}

/** Current language, a translator for {en, hi} content, and the fixed labels */
export function useLang(): { lang: Lang; t: (v: T) => string; s: Strings } {
  const l = useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => lang,
  )
  return { lang: l, t: (v) => v[l], s: strings[l] as Strings }
}
