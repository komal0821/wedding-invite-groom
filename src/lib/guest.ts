import { wedding, type Lang } from '../data/wedding'
import { strings } from '../data/strings'

export const guestName = () =>
  new URLSearchParams(window.location.search).get('guest')?.replace(/\s+/g, ' ').trim().slice(0, 60) ?? ''

/** ?guest=Sharma%20Family → "Dear Sharma Family" · "आदरणीय Sharma Family" */
export function guestGreeting(lang: Lang) {
  const name = guestName()
  return name ? `${strings[lang].gate.greetingPrefix} ${name}` : wedding.greeting.defaultGuest[lang]
}
