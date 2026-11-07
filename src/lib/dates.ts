import { wedding, type Lang, type WeddingEvent } from '../data/wedding'

const tz = wedding.timeZone
const locale = (lang: Lang) => (lang === 'hi' ? 'hi-IN' : 'en-IN')

const parts = (iso: string, opts: Intl.DateTimeFormatOptions, lang: Lang = 'en') =>
  new Intl.DateTimeFormat(locale(lang), { timeZone: tz, numberingSystem: 'latn', ...opts }).format(new Date(iso))

export const dayNum = (iso: string) => parts(iso, { day: '2-digit' })
export const monthNum = (iso: string) => parts(iso, { month: '2-digit' })
export const yearNum = (iso: string) => parts(iso, { year: 'numeric' })
export const monthShort = (iso: string, lang: Lang) => parts(iso, { month: lang === 'hi' ? 'long' : 'short' }, lang)
export const monthLong = (iso: string, lang: Lang) => parts(iso, { month: 'long' }, lang)
export const weekday = (iso: string, lang: Lang) => parts(iso, { weekday: 'long' }, lang)

export const longDate = (iso: string, lang: Lang) =>
  parts(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }, lang)

/** "5:30 PM" · "शाम 5:30 बजे" */
export function time(iso: string, lang: Lang) {
  const [h, m] = parts(iso, { hour: 'numeric', minute: '2-digit', hourCycle: 'h23' }).split(':').map(Number)
  const h12 = h % 12 || 12
  const mm = String(m).padStart(2, '0')
  if (lang === 'en') return `${h12}:${mm} ${h < 12 ? 'AM' : 'PM'}`
  const period = h < 4 ? 'रात' : h < 12 ? 'सुबह' : h < 16 ? 'दोपहर' : h < 20 ? 'शाम' : 'रात'
  return `${period} ${h12}:${mm} बजे`
}

/** "5:30 PM – 10:00 PM", or "7:00 PM onwards" when the event has a timeNote */
export function eventTime(ev: WeddingEvent, lang: Lang) {
  if (ev.timeNote) return `${time(ev.start, lang)} ${ev.timeNote[lang]}`
  return `${time(ev.start, lang)} – ${time(ev.end, lang)}`
}
