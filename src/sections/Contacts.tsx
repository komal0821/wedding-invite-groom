import { m } from 'framer-motion'
import { wedding } from '../data/wedding'
import { useLang } from '../lib/lang'
import { PhoneIcon, WhatsAppIcon } from '../components/Icons'

/** "Mr Amresh Singh" → "AS" */
const initials = (name: string) =>
  name
    .replace(/^(Mr|Mrs|Ms|Dr|Shri|Smt)\.?\s+/i, '')
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')

const pretty = (phone: string) => phone.replace(/^\+91(\d{5})(\d{5})$/, '+91 $1 $2')

export function Contacts() {
  const { t, s } = useLang()
  return (
    <section className="section contacts">
      <div className="section-inner">
        <p className="eyebrow" data-reveal>
          {s.contacts.eyebrow}
        </p>
        <h2 className="heading shimmer" data-reveal>
          {s.contacts.heading}
        </h2>
        <div className="contact-list">
          {wedding.contacts.map((c, i) => (
            <m.div key={c.phone} className="contact-card" data-reveal={i % 2 ? 'right' : 'left'} whileTap={{ scale: 0.98 }}>
              <span className="contact-avatar" aria-hidden>
                {initials(c.name.en)}
              </span>
              <div className="contact-info">
                <strong>{t(c.name)}</strong>
                <span>{t(c.relation)}</span>
                <a href={`tel:${c.phone}`} className="contact-phone">
                  {pretty(c.phone)}
                </a>
              </div>
              <div className="contact-actions">
                <a className="icon-btn call" href={`tel:${c.phone}`} aria-label={`${s.contacts.call} ${t(c.name)}`}>
                  <PhoneIcon />
                </a>
                <a
                  className="icon-btn wa"
                  href={`https://wa.me/${c.phone.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.contacts.whatsapp} ${t(c.name)}`}
                >
                  <WhatsAppIcon />
                </a>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  )
}
