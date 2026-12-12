/**
 * ─────────────────────────────────────────────────────────────
 *  ALL INVITATION CONTENT LIVES HERE.
 *  Edit this file only — components read everything from it.
 *  Values marked  ✏️  are worth double-checking before sending.
 *
 *  Text that guests read is written twice:  { en: 'English', hi: 'हिन्दी' }
 *  (Fixed labels like "Save the date" live in src/data/strings.ts.)
 * ─────────────────────────────────────────────────────────────
 *
 *  Dates: ISO strings WITH the +05:30 offset
 *  (e.g. '2027-02-20T19:00:00+05:30') so times are right everywhere.
 *  Phones: full international format, e.g. '+916201646432'.
 */

export type Lang = 'en' | 'hi'
export type T = { en: string; hi: string }

export type EventTheme = 'tilak' | 'haldi' | 'sangeet' | 'wedding' | 'mehendi' | 'reception'

export interface WeddingEvent {
  id: string
  name: T
  tagline: T
  theme: EventTheme
  start: string
  /** Used for the calendar file */
  end: string
  /**
   * Optional wording after the start time instead of "start – end",
   * e.g. { en: 'onwards', hi: 'से' } → "7:00 PM onwards" / "शाम 7:00 बजे से"
   */
  timeNote?: T
  venue: T
  address: T
  /** Google Maps link ("Share" → "Copy link" in the Maps app) */
  mapUrl: string
  dressCode?: T
}

export interface Person {
  /** Short name used in the big lettering */
  name: T
  fullName: T
  /** Name as written on the formal invitation line */
  formalName: T
  /** Parents, as they should appear on the card */
  parents: T
  /** Grandparents (shown above the parents in the hero). Leave empty to hide the line */
  grandparents: T
  /** Shown on the back of the photo card when tapped */
  about: T
  photo: string
}

export interface Contact {
  name: T
  relation: T
  phone: string
}

/** House No. 116, Road No. 3, Rajput Colony, Hajipur: Haldi & Matkor and Sangeet & Mehendi */
const HOME_MAP = 'https://maps.app.goo.gl/XFChrd1UpP8LTvEH7'


export const wedding = {
  /** ✏️ The final public URL (needed for the WhatsApp link preview image) */
  siteUrl: 'https://wedding-invitation-digital.vercel.app',
  timeZone: 'Asia/Kolkata',

  bride: {
    name: { en: 'Kajal', hi: 'काजल' },
    fullName: { en: 'Kajal Singh', hi: 'काजल सिंह' },
    formalName: { en: 'Kajal Singh', hi: 'सौ. कां. काजल' },
    parents: { en: 'Mr Amresh Singh & Mrs Pushpa Singh', hi: 'श्री अमरेश सिंह एवं श्रीमती पुष्पा सिंह' },
    grandparents: { en: 'Shri Parshuram Singh & Smt Singashan Devi', hi: 'श्री परशुराम सिंह एवं श्रीमती सिंघासन देवी' },
    about: {
      en: 'Gentle, cheerful and the heart of her family — she fills every home with warmth.',
      hi: 'सरल, हँसमुख और परिवार की लाडली — जहाँ जाती है, अपनापन बिखेर देती है।',
    },
    photo: 'images/bride.webp',
  } satisfies Person,

  groom: {
    name: { en: 'Manuranjan', hi: 'मनुरंजन' },
    fullName: { en: 'Manuranjan Singh', hi: 'मनुरंजन सिंह' },
    formalName: { en: 'Manuranjan Singh', hi: 'चि. मनुरंजन' },
    parents: { en: 'Mr Chandeshwar Singh & Mrs Mithlesh Devi', hi: 'श्री चंदेश्वर सिंह एवं श्रीमती मिथलेश देवी' },
    grandparents: { en: 'Late Shri Inderdev Singh & Late Smt Shivpati Devi', hi: 'स्व. श्री इन्द्रदेव सिंह एवं स्व. श्रीमती शिवपति देवी' },
    about: {
      en: 'Calm, caring and devoted to his family — a son his parents are proud of.',
      hi: 'शांत, स्नेही और परिवार के प्रति समर्पित — माता-पिता का गौरव।',
    },
    photo: 'images/groom.webp',
  } satisfies Person,

  /** ✏️ Wedding start (hearts + countdown). Time not confirmed yet — set to 7 PM. */
  weddingDate: '2027-02-20T19:00:00+05:30',

  events: [
    {
      id: 'tilak',
      name: { en: 'Tilak', hi: 'तिलक' },
      tagline: { en: 'The tilak ceremony at the groom’s home', hi: 'वर पक्ष के घर तिलक समारोह' },
      theme: 'tilak',
      start: '2027-02-15T11:00:00+05:30', // ✏️ time not confirmed
      end: '2027-02-15T18:00:00+05:30',
      timeNote: { en: 'onwards', hi: 'से' },
      venue: { en: 'Mithlesh Devi Sadan', hi: 'मिथलेश देवी सदन' },
      address: { en: 'Mathia Bhopat, Motihari, Bihar 845315', hi: 'मठिया भोपत, मोतिहारी, बिहार 845315' },
      mapUrl: 'https://maps.app.goo.gl/p1HuQbzdvR8LwqzQ9',
    },
    {
      id: 'haldi',
      name: { en: 'Haldi & Matkor', hi: 'हल्दी एवं मटकोर' },
      tagline: { en: 'Turmeric, the matkor rituals and blessings', hi: 'हल्दी, मटकोर की रस्म और आशीर्वाद के संग' },
      theme: 'haldi',
      start: '2027-02-18T17:30:00+05:30',
      end: '2027-02-18T22:00:00+05:30',
      venue: { en: 'House No. 116, Road No. 3', hi: 'मकान नं. 116, रोड नं. 3' },
      address: { en: 'Rajput Colony, Rajput Nagar, Hajipur, Bihar 844101', hi: 'राजपूत कॉलोनी, राजपूत नगर, हाजीपुर, बिहार 844101' },
      mapUrl: HOME_MAP,
      dressCode: { en: 'A touch of yellow', hi: 'पीले परिधान' },
    },
    {
      id: 'sangeet',
      name: { en: 'Sangeet & Mehendi', hi: 'संगीत एवं मेहंदी' },
      tagline: { en: 'An evening of mehendi, music and dance', hi: 'मेहंदी, संगीत और नृत्य की एक शाम' },
      theme: 'sangeet',
      start: '2027-02-19T17:30:00+05:30',
      end: '2027-02-19T23:59:00+05:30',
      timeNote: { en: 'onwards — till you can dance!', hi: 'से — जब तक आप नाच सकें!' },
      venue: { en: 'House No. 116, Road No. 3', hi: 'मकान नं. 116, रोड नं. 3' },
      address: { en: 'Rajput Colony, Rajput Nagar, Hajipur, Bihar 844101', hi: 'राजपूत कॉलोनी, राजपूत नगर, हाजीपुर, बिहार 844101' },
      mapUrl: HOME_MAP,
    },
    {
      id: 'wedding',
      name: { en: 'Wedding', hi: 'शुभ विवाह' },
      tagline: { en: 'Seven pheras, a lifetime together', hi: 'सात फेरे, सात जन्मों का साथ' },
      theme: 'wedding',
      start: '2027-02-20T19:00:00+05:30', // ✏️ time not confirmed
      end: '2027-02-21T02:00:00+05:30',
      timeNote: { en: 'onwards', hi: 'से' },
      venue: { en: 'Aashiyana Palace', hi: 'आशियाना पैलेस' },
      address: { en: 'Sonpur, Bihar', hi: 'सोनपुर, बिहार' },
      mapUrl: 'https://maps.app.goo.gl/AaiQbkz5ALpjLkji7',
    },
  ] satisfies WeddingEvent[],

  hashtag: '#KajalWedsManuranjan',

  contacts: [
    { name: { en: 'Mr Amresh Singh', hi: 'श्री अमरेश सिंह' }, relation: { en: 'Father of the Bride', hi: 'वधू के पिता' }, phone: '+916201646432' },
    { name: { en: 'Mrs Pushpa Singh', hi: 'श्रीमती पुष्पा सिंह' }, relation: { en: 'Mother of the Bride', hi: 'वधू की माता' }, phone: '+918051154165' },
  ] satisfies Contact[],

  rsvp: {
    /**
     * ✏️ Paste your Google Apps Script web-app URL here (see README → RSVP).
     * Leave empty and RSVPs open WhatsApp to `whatsappFallback` instead.
     */
    scriptUrl: 'https://script.google.com/macros/s/AKfycbxwjvNI2-MKrz5MUxurbR_PWNVV6Fv0vaZBRGNQDA4hJqbRszKouTbwX_N-OcFVkHg/exec',
    whatsappFallback: '+916201646432', // bride's father
  },

  /**
   * Background music: "Mangal Rang", played from `start` (seconds) and looped back
   * to `start` with soft fades. Add `end: <seconds>` to loop a shorter part.
   */
  music: {
    src: 'music/mangal-rang.mp3',
    start: 48,
    end: undefined as number | undefined,
    volume: 0.5,
  },

  shloka: ['वक्रतुण्ड महाकाय', 'सूर्यकोटि समप्रभ ।', 'निर्विघ्नं कुरु मे देव', 'सर्वकार्येषु सर्वदा ॥'],

  story: {
    title: { en: 'Two Families, One Bond', hi: 'दो परिवार, एक बंधन' },
    message: {
      en: 'With the grace of the Almighty and the blessings of our elders, two families come together to celebrate a new beginning. As Kajal and Manuranjan begin their journey of togetherness, our joy will be complete only with your presence and blessings. We look forward to welcoming you with all our hearts.',
      hi: 'ईश्वर की असीम कृपा और बड़ों के आशीर्वाद से दो परिवार एक नए रिश्ते में बंध रहे हैं। काजल और मनुरंजन अपने जीवन की नई यात्रा आरंभ कर रहे हैं। आपकी उपस्थिति और आशीर्वाद से ही हमारी खुशियाँ पूर्ण होंगी। आपके आगमन की हार्दिक प्रतीक्षा रहेगी।',
    },
  },

  greeting: {
    /** Shown on the gate when no ?guest= is in the link */
    defaultGuest: { en: 'Dear Family & Friends', hi: 'आदरणीय परिजन एवं मित्रगण' },
  },

  /** Footer sign-off */
  familySignoff: { en: 'The Singh Family', hi: 'समस्त सिंह परिवार' },

  /**
   * Artwork. Drop files with these names into /public/images and they are
   * picked up automatically; until then illustrated fallbacks are shown.
   */
  images: {
    /** Optional painted garden background for the invitation screen (replaces the drawn garden) */
    heroBg: 'images/hero-bg.webp',
    /** Opening screen: the parents greeting guests with folded hands (pranam). Any format works */
    /** Optional full-screen painting for the opening screen (replaces the drawn hands) */
    gateArt: 'images/gate-art.webp',
    /** Optional landscape version of it for laptops / desktops */
    gateArtWide: 'images/gate-art-wide.webp',
    /** Where the hands meet in each painting, in % of its width / height: the light glows from here */
    gateArtFocus: [53, 57.5] as [number, number],
    gateArtWideFocus: [50, 59] as [number, number],
    /**
     * Mandap: bride and groom as two cut-outs drawn on the SAME canvas size, so that when
     * both are placed on top of each other they form the couple. They walk in from the sides.
     */
    ganesh: 'images/ganesh.webp',
    /** The mandap painting (2:3 portrait) */
    mandapScene: 'images/mandap-scene.webp',
    baraat: 'images/baraat.webp',
  },

  /** Link-preview text (WhatsApp / social) — shown before the guest picks a language */
  meta: {
    title: 'Kajal & Manuranjan · शुभ विवाह · Wedding Invitation',
    description: 'You are cordially invited · आप सादर आमंत्रित हैं · 15–20 February 2027 · Motihari, Hajipur & Sonpur, Bihar',
    ogImage: 'images/og-image.jpg',
  },
}

export type Wedding = typeof wedding
