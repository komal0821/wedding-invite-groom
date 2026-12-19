import { useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { wedding } from '../data/wedding'
import { celebrate } from '../lib/confetti'
import { guestName } from '../lib/guest'
import { useLang } from '../lib/lang'
import { getLenis, REDUCED } from '../lib/motion'
import { Divider } from '../components/Divider'

const SIDES = ['groom', 'bride', 'both'] as const
const DECLINE = 'decline'
const SIDE_EN = { bride: "Bride's side", groom: "Groom's side", both: 'Both' }

type Status = 'idle' | 'sending' | 'done'
type FieldKey = 'errName' | 'errPhone' | 'errEvents' | 'errSide' | 'errNote'

/** Indian numbers: 10 digits starting 6–9 (a typed 0 or 91 prefix is dropped). Others: 7–15 digits */
function cleanPhone(code: string, phone: string) {
  const cc = code.replace(/\D/g, '')
  const digits = phone.replace(/\D/g, '')
  if (cc !== '91') return cc && digits.length >= 7 && digits.length <= 15 ? digits : ''
  const local = digits.replace(/^(0|91)(?=\d{10}$)/, '')
  return /^[6-9]\d{9}$/.test(local) ? local : ''
}

const Star = () => (
  <span className="req" aria-hidden>
    {' *'}
  </span>
)

function FieldError({ id, show, text }: { id: FieldKey; show: boolean; text: string }) {
  return show ? (
    <p className="form-error" role="alert" id={id}>
      {text}
    </p>
  ) : null
}

function Chip({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: string }) {
  return (
    <m.button
      type="button"
      className={`chip ${selected ? 'is-on' : ''}`}
      aria-pressed={selected}
      onClick={onClick}
      whileTap={{ scale: 0.92 }}
      layout
    >
      <AnimatePresence initial={false}>
        {selected && (
          <m.svg
            viewBox="0 0 16 16"
            className="chip-tick"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 14, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            aria-hidden
          >
            <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </m.svg>
        )}
      </AnimatePresence>
      {children}
    </m.button>
  )
}

export function Rsvp() {
  const { lang, t, s } = useLang()
  const r = s.rsvp
  const [name, setName] = useState(guestName)
  const [code, setCode] = useState('+91')
  const [phone, setPhone] = useState('')
  /** Selected event ids, or [DECLINE] */
  const [events, setEvents] = useState<string[]>(wedding.events.map((e) => e.id))
  const [side, setSide] = useState<(typeof SIDES)[number] | ''>('')
  const [guests, setGuests] = useState(1)
  const [note, setNote] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [errorKey, setErrorKey] = useState<'' | FieldKey | 'errNetwork'>('')
  const form = useRef<HTMLFormElement>(null)

  /** Show the message under the field, bring it into view and put the cursor there */
  const fail = (key: FieldKey) => {
    setErrorKey(key)
    const field = form.current?.querySelector<HTMLElement>(`[data-field="${key}"]`)
    if (!field) return
    const target = field.querySelector<HTMLElement>('[data-focus]') ?? field.querySelector<HTMLElement>('input, textarea, button')
    target?.focus({ preventScroll: true })
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(field, { offset: -window.innerHeight * 0.25 })
    else field.scrollIntoView({ block: 'center', behavior: REDUCED ? 'auto' : 'smooth' })
  }
  const clear = (key: FieldKey) => setErrorKey((k) => (k === key ? '' : k))

  const declined = events.includes(DECLINE)
  const eventName = (id: string, l: 'en' | 'hi') => wedding.events.find((e) => e.id === id)?.name[l] ?? id

  const toggleEvent = (id: string) => {
    clear('errEvents')
    setEvents((list) => {
      if (id === DECLINE) return list.includes(DECLINE) ? [] : [DECLINE]
      const base = list.filter((e) => e !== DECLINE)
      return base.includes(id) ? base.filter((e) => e !== id) : [...base, id]
    })
  }

  const finish = () => {
    setStatus('done')
    setTimeout(celebrate, 450)
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const digits = cleanPhone(code, phone)
    if (name.trim().length < 2) return fail('errName')
    if (!digits) return fail('errPhone')
    if (!events.length) return fail('errEvents')
    if (!side) return fail('errSide')
    if (note.trim().length < 2) return fail('errNote')
    setErrorKey('')

    if (!wedding.rsvp.scriptUrl) {
      // No Sheet configured: hand the RSVP to WhatsApp instead (synchronously, so pop-up blockers allow it)
      const w = r.wa
      const couple = `${t(wedding.groom.name)} ${s.hero.amp} ${t(wedding.bride.name)}`
      const text = [
        w.title(couple),
        `${w.name}: ${name.trim()}`,
        `${w.phone}: ${code.trim()} ${digits}`,
        declined ? w.decline : `${w.attending}: ${events.map((id) => eventName(id, lang)).join(', ')}`,
        declined ? '' : `${w.guests}: ${guests}`,
        side ? r.sides[side] : '',
        note.trim() ? `${w.note}: ${note.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n')
      window.open(`https://wa.me/${wedding.rsvp.whatsappFallback.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`, '_blank')
      finish()
      return
    }

    setStatus('sending')
    try {
      // Sheet rows are always in English so they read consistently; text/plain avoids a CORS preflight
      await fetch(wedding.rsvp.scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          name: name.trim(),
          phone: `${code.trim()} ${digits}`,
          attending: declined ? 'No' : 'Yes',
          events: declined ? '' : events.map((id) => eventName(id, 'en')).join(', '),
          guests: declined ? 0 : guests,
          side: side ? SIDE_EN[side] : '',
          note: note.trim(),
          language: lang === 'hi' ? 'Hindi' : 'English',
        }),
      })
      finish()
    } catch {
      setStatus('idle')
      setErrorKey('errNetwork')
    }
  }

  const done = status === 'done'

  return (
    <section className="section rsvp" id="rsvp">
      <div className="section-inner">
        <p className="eyebrow" data-reveal>
          {r.eyebrow}
        </p>
        <h2 className="heading shimmer" data-reveal>
          {r.heading}
        </h2>

        <form ref={form} className="rsvp-card" onSubmit={submit} noValidate data-reveal>
          <AnimatePresence initial={false}>
            {!done && (
              <m.div
                key="fields"
                className="rsvp-fields"
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              >
                <label className="field" data-field="errName">
                  <span>
                    {r.name}
                    <Star />
                  </span>
                  <input
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      clear('errName')
                    }}
                    autoComplete="name"
                    placeholder={r.namePh}
                    required
                    aria-invalid={errorKey === 'errName'}
                  />
                  <FieldError id="errName" show={errorKey === 'errName'} text={r.errName} />
                </label>

                <label className="field" data-field="errPhone">
                  <span>
                    {r.phone}
                    <Star />
                  </span>
                  <div className="phone-row">
                    <input
                      className="phone-code"
                      value={code}
                      onChange={(e) => {
                        setCode(e.target.value)
                        clear('errPhone')
                      }}
                      inputMode="tel"
                      aria-label="Country code"
                    />
                    <input
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value)
                        clear('errPhone')
                      }}
                      inputMode="tel"
                      autoComplete="tel-national"
                      placeholder="00000 00000"
                      data-focus
                      required
                      aria-label={r.phone}
                      aria-invalid={errorKey === 'errPhone'}
                    />
                  </div>
                  <FieldError id="errPhone" show={errorKey === 'errPhone'} text={r.errPhone} />
                </label>

                <fieldset className="field" data-field="errEvents">
                  <legend>
                    {r.attending}
                    <Star />
                  </legend>
                  <div className="chips">
                    {wedding.events.map((ev) => (
                      <Chip key={ev.id} selected={events.includes(ev.id)} onClick={() => toggleEvent(ev.id)}>
                        {t(ev.name)}
                      </Chip>
                    ))}
                    <Chip selected={declined} onClick={() => toggleEvent(DECLINE)}>
                      {r.decline}
                    </Chip>
                  </div>
                  <FieldError id="errEvents" show={errorKey === 'errEvents'} text={r.errEvents} />
                </fieldset>

                {!declined && (
                  <div className="field">
                    <span>
                      {r.guests}
                      <Star />
                    </span>
                    <div className="stepper">
                      <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} aria-label={r.fewer}>
                        −
                      </button>
                      <m.output key={guests} initial={{ scale: 1.4, opacity: 0.4 }} animate={{ scale: 1, opacity: 1 }}>
                        {guests}
                      </m.output>
                      <button type="button" onClick={() => setGuests((g) => Math.min(20, g + 1))} aria-label={r.more}>
                        +
                      </button>
                    </div>
                  </div>
                )}

                <fieldset className="field" data-field="errSide">
                  <legend>
                    {r.side}
                    <Star />
                  </legend>
                  <div className="chips">
                    {SIDES.map((k) => (
                      <Chip key={k} selected={side === k} onClick={() => {
                          setSide(k)
                          clear('errSide')
                        }}
                      >
                        {r.sides[k]}
                      </Chip>
                    ))}
                  </div>
                  <FieldError id="errSide" show={errorKey === 'errSide'} text={r.errSide} />
                </fieldset>

                <label className="field" data-field="errNote">
                  <span>
                    {r.note}
                    <Star />
                  </span>
                  <textarea
                    value={note}
                    onChange={(e) => {
                      setNote(e.target.value)
                      clear('errNote')
                    }}
                    rows={3}
                    placeholder={r.notePh}
                    required
                    aria-invalid={errorKey === 'errNote'}
                  />
                  <FieldError id="errNote" show={errorKey === 'errNote'} text={r.errNote} />
                </label>

                <AnimatePresence>
                  {errorKey === 'errNetwork' && (
                    <m.p className="form-error" role="alert" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      {r.errNetwork}
                    </m.p>
                  )}
                </AnimatePresence>
              </m.div>
            )}
          </AnimatePresence>

          <div className="submit-row">
            <m.button
              type="submit"
              className="btn btn-maroon submit-btn"
              disabled={status !== 'idle'}
              animate={{ width: done ? 56 : status === 'sending' ? 180 : 260, borderRadius: 999 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              aria-label={done ? r.sent : r.send}
            >
              <AnimatePresence mode="wait" initial={false}>
                {done ? (
                  <m.svg key="tick" viewBox="0 0 24 24" className="submit-tick" initial={{ scale: 0 }} animate={{ scale: 1 }}>
                    <m.path
                      d="M5 12.5l4.5 4.5L19 7.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                    />
                  </m.svg>
                ) : status === 'sending' ? (
                  <m.span key="sending" className="spinner" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
                ) : (
                  <m.span key="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    {r.send}
                  </m.span>
                )}
              </AnimatePresence>
            </m.button>
          </div>

          <AnimatePresence>
            {done && (
              <m.div
                className="thanks"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.7 }}
              >
                <p className="script thanks-title">
                  {r.thanks}
                  {name.trim() ? `, ${name.trim().split(' ')[0]}` : ''}!
                </p>
                <p>{declined ? r.thanksNo : r.thanksYes}</p>
              </m.div>
            )}
          </AnimatePresence>
        </form>
        <Divider />
      </div>
    </section>
  )
}
