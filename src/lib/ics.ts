import { wedding, type Lang, type WeddingEvent } from '../data/wedding'

const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

const escapeText = (s: string) =>
  s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n')

const bytes = (s: string) => new TextEncoder().encode(s).length

/** RFC 5545: lines longer than 75 octets are folded with CRLF + space (Hindi is 3 bytes/char) */
const fold = (line: string) => {
  const out: string[] = []
  let cur = ''
  for (const ch of line) {
    if (bytes(cur + ch) > 74) {
      out.push(cur)
      cur = ' '
    }
    cur += ch
  }
  out.push(cur)
  return out.join('\r\n')
}

const title = (ev: WeddingEvent, lang: Lang) =>
  `${ev.name[lang]} · ${wedding.groom.name[lang]} ${lang === 'hi' ? 'संग' : '&'} ${wedding.bride.name[lang]}`
const where = (ev: WeddingEvent, lang: Lang) => `${ev.venue[lang]}, ${ev.address[lang]}`

const details = (ev: WeddingEvent, lang: Lang) =>
  [ev.tagline[lang], ev.scheduleNote?.[lang].replace(/\*\*/g, ''), ev.mapUrl].filter(Boolean).join('\n')

export function buildIcs(ev: WeddingEvent, lang: Lang) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invite//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${ev.id}-${stamp(ev.start)}@wedding-invite-manu`,
    `DTSTAMP:${stamp(new Date().toISOString())}`,
    `DTSTART:${stamp(ev.start)}`,
    `DTEND:${stamp(ev.end)}`,
    `SUMMARY:${escapeText(title(ev, lang))}`,
    `LOCATION:${escapeText(where(ev, lang))}`,
    `DESCRIPTION:${escapeText(details(ev, lang))}`,
    `URL:${ev.mapUrl}`,
    'BEGIN:VALARM',
    'TRIGGER:-PT3H',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeText(title(ev, lang))}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return lines.map(fold).join('\r\n')
}

export function downloadIcs(ev: WeddingEvent, lang: Lang) {
  const blob = new Blob([buildIcs(ev, lang)], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${ev.id}-${wedding.groom.name.en}-${wedding.bride.name.en}.ics`.toLowerCase()
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}

export const googleCalendarUrl = (ev: WeddingEvent, lang: Lang) =>
  'https://calendar.google.com/calendar/render?' +
  new URLSearchParams({
    action: 'TEMPLATE',
    text: title(ev, lang),
    dates: `${stamp(ev.start)}/${stamp(ev.end)}`,
    location: where(ev, lang),
    details: details(ev, lang),
  }).toString()
