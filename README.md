# Wedding Invitation

A mobile-first, scroll-animated digital wedding invitation: Shiva's hand with a golden trishul and the bride's mehndi hand
reaching for each other, falling rose and marigold petals, stroke-drawn names, a Sanskrit blessing,
stacked event cards, a mandap curtain reveal, an RSVP form that writes to Google
Sheets, and a live countdown.

Built with Vite + React + TypeScript, GSAP + ScrollTrigger, Lenis, Framer Motion and
canvas-confetti. It is designed for a 390 px phone screen opened from a WhatsApp link,
and scales up gracefully on larger screens.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173  (use DevTools device mode, 390 × 844)
npm run build      # production build → dist/
npm run preview    # serve the production build locally
npm run og         # regenerate the WhatsApp preview image from wedding.ts
```

Requires Node 22.6 or newer.

---

## Editing the content

**Everything a guest reads lives in [`src/data/wedding.ts`](src/data/wedding.ts).**
You never need to touch a component. Values worth double-checking are marked `✏️`.

Every guest-facing text is written in both languages, as `{ en: '…', hi: '…' }`.
Fixed labels such as "Save the date" / "शुभ तिथि" are in
[`src/data/strings.ts`](src/data/strings.ts).

| What | Where in `wedding.ts` |
| --- | --- |
| Names, parents, "In a few words" note, photos | `bride`, `groom` |
| Main wedding date (hearts + countdown) | `weddingDate` |
| Haldi / Sangeet / Wedding cards | `events[]` (name, tagline, theme, start, end, venue, address, mapUrl, dressCode) |
| Hashtag | `hashtag` |
| Contact cards | `contacts[]` |
| RSVP endpoint / WhatsApp fallback | `rsvp` |
| Music file | `music.src` |
| Shloka | `shloka` |
| Family message | `story` |
| Footer sign-off | `familySignoff` |
| Link-preview title/description | `meta`, `siteUrl` |

Tips:

- **Dates.** Write them as ISO strings with the Indian offset, e.g.
  `'2027-02-13T19:30:00+05:30'`. Times then display correctly for guests anywhere.
- **Map links.** In Google Maps tap *Share → Copy link* and paste it as `mapUrl`.
- **Phones.** Use the full international format: `'+919876543210'`.
- **Event themes.** `haldi` (turmeric and marigolds), `sangeet` (purple/pink with music
  notes) and `wedding` (maroon/gold mandap) are built in. `mehendi` and `reception`
  also work. You can add or remove events freely; the stacked-card animation adapts.
- After changing names or the date, run **`npm run og`** so the WhatsApp preview image
  matches.

- **Times without an end.** Set `timeNote` to show "7:00 PM onwards" / "शाम 7:00
  बजे से" instead of a start–end range. The Sangeet uses it for "till you can dance!".

### English / हिन्दी

The opening screen asks guests to pick **English** or **हिन्दी**. The whole card,
including dates, times, the calendar file and the WhatsApp RSVP message, then
appears in that language. A small button at the top right switches language at any
time, and the browser remembers the choice.

To send elders a link that opens in Hindi straight away, add `lang=hi`:

```
https://your-site.vercel.app/?lang=hi&guest=Sharma%20Ji   →  "आदरणीय Sharma Ji", Hindi preselected
```

### Personalised links

Add `?guest=` to the link to greet each family by name on the opening screen. The name
is also pre-filled in the RSVP form:

```
https://your-site.vercel.app/?guest=Sharma%20Family   →  "Dear Sharma Family"
```

Without the parameter the gate shows `greeting.defaultGuest`.

---

## Music

Put your track in **`public/music/`** and set `music.src` (and `music.start`, the second it starts from) in `src/data/wedding.ts`. It starts only when the guest taps
"Tap to open" (browsers block autoplay before a tap) and fades in over 2.5 s. It pauses
when the guest switches apps and resumes when they return. The floating button at the
bottom right toggles it. If the file is missing, the button doesn't appear.

Keep it light: 96–128 kbps, a 1–2 minute loop, about 1–2 MB.

---

## Images

The site ships with hand-drawn SVG illustrations for every image, so it looks finished
before you have any artwork. To use your own, save a file with the exact name below
into **`public/images/`**. It is detected at build time and replaces the fallback; no
code changes are needed. Images that don't exist are never requested, so there are no
404s.

Export art as **WebP** (quality 80–85) and keep each file under about 250 KB. Use
transparent backgrounds where noted: those layers sit on top of others.

| File | Size (px) | Where it appears | Suggested AI image prompt |
| --- | --- | --- | --- |
| `hero-bg.webp` *(optional)* | 1080 × 2340 | Painted palace-garden background behind the invitation text (replaces the drawn garden). Keep the centre calm and plain for the words | *"Vertical 9:16 Indian pichwai / Mughal miniature style wedding invitation background, soft blush-grey paper, pale white blossom vines hanging from the top corners, a round green garden tree on the left edge, a white marble chhatri pavilion with pink rose garlands and a peacock on the right edge, lush ferns and pink roses along the bottom, the whole centre left empty and plain for text, delicate, elegant, no text, no people"* |
| `couple.webp` | 800 × 920, transparent | Bride and groom figure in the hero | *"Illustrated Rajput bride in a poshak with odhni veil and Rajput groom in an ivory achkan with a saffron safa and a talwar at his waist, holding hands under a floral arch, elegant flat illustration, warm gold rim light, full body, isolated on transparent background"* |
| `ganesh.webp` | 480 × 520, transparent | Top of the blessing card | *"Minimal line-art Lord Ganesha emblem in shimmering gold foil, seated on a lotus within a fine circular halo, elegant and symmetrical, isolated on transparent background, no text"* |
| `baraat.webp` | 1440 × 1000 | Bottom of the countdown section (replaces the drawn baraat) | *"Rajput baraat procession at night: groom in an ivory sherwani and saffron safa with sehra on a decorated white horse under a red royal chhatra umbrella, dhol player and torch bearers, a Rajasthani hill fort with lit windows behind, elegant flat illustration, maroon background"* |
| `bride.jpg` | 640 × 880 | "Meet the Bride" arched frame (top-aligned crop) | A real portrait photo (face in the upper third) |
| `groom.jpg` | 640 × 880 | "Meet the Groom" arched frame | A real portrait photo |
| `og-image.jpg` | 1200 × 630 | WhatsApp / social link preview | Generated by `npm run og`; or design your own, keep the key content centred, under 300 KB |

### Bride & groom artwork

The couple artwork comes from the cartoon picture you provided
(`docs/couple-cartoon-original.png`). I cut the two people out and split them into
separate images, so they can be animated independently:

| File | Used for |
| --- | --- |
| `mandap-scene.webp` | **Mandap**: the painted wedding scene (2:3 portrait, 1024 × 1536). The camera starts close on the couple and the sacred fire and pulls back as guests scroll. If you replace the painting, update the fire, diya and focus positions at the top of [`MandapReveal.tsx`](src/sections/MandapReveal.tsx) |
| `bride.webp` / `groom.webp` | "Meet the Bride & Groom" arches, one person each |
| `gate-art.webp` *(optional)* | Full-screen painting for the very first (language) screen, portrait about 1080 × 1920. Shows instead of the drawn Shiva & bride hands. Set `images.gateArtFocus` in `wedding.ts` to where the hands meet (% across, % down) |

If you replace the artwork, save it under the same names.

To make new artwork in the same style, give ChatGPT or Gemini your photos with a prompt such as:

> *Semi-realistic Indian wedding cartoon illustration, soft digital painting, delicate brushwork, rich fabric and gold jewellery detail, elegant and royal, full body, plain cream background.* A Rajput bride and groom (faces as in the attached photos) standing side by side. Groom: maroon and gold sherwani, saffron safa with a gold brooch, pearl mala, talwar. Bride: deep pink Rajputi poshak lehenga with heavy gold zari, sheer pink odhni over her head, borla, nath, aad necklace and chuda.

Ask for the picture with a plain background, then remove the background (ChatGPT can,
or use remove.bg).

Any image format is picked up automatically: `hero-bg.jpg` replaces `hero-bg.webp`.

---

## WhatsApp link preview (Open Graph)

`index.html` contains Open Graph and Twitter tags. They are filled in at build time from
`wedding.ts → meta` and `siteUrl`.

1. Set `siteUrl` to your final public URL. The preview image must be an absolute URL.
2. Run `npm run og` after editing names or the date.
3. Deploy, then paste the link into WhatsApp to check the preview.

WhatsApp caches previews. If you change them after sharing, add a throwaway query to
the link, e.g. `…/?v=2`. You can also inspect the tags with the
[Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/).

---

## RSVP to Google Sheets

The form posts to a small Google Apps Script that appends a row per response. If
`rsvp.scriptUrl` is left empty, the form opens WhatsApp instead, with a prefilled
message to `rsvp.whatsappFallback` (the bride's father by default).

**Setup (about 5 minutes):**

1. Create a new Google Sheet, e.g. "Wedding RSVPs".
2. In the Sheet, open **Extensions → Apps Script**.
3. Delete the starter code and paste in everything from
   [`docs/rsvp-apps-script.gs`](docs/rsvp-apps-script.gs). Optionally set
   `NOTIFY_EMAIL` to get an email per RSVP. Click **Save**.
4. Click **Deploy → New deployment**. Choose type **Web app**, then set:
   - *Execute as:* **Me**
   - *Who has access:* **Anyone**
5. Click **Deploy** and authorise when Google asks. You may see *"Google hasn't
   verified this app"*: choose *Advanced → Go to … (unsafe)*. It is your own script.
6. Copy the **Web app URL** (it ends in `/exec`) and paste it into
   `wedding.ts → rsvp.scriptUrl`.
7. Open that URL in a browser. You should see "RSVP endpoint is live ✓". Then submit a
   test RSVP from the site and check that a row appears in the **RSVPs** tab.

If you edit the script later, use **Deploy → Manage deployments → Edit → Version: New
version**. Creating a new deployment would change the URL.

Columns written: Received, Name, Phone, Attending, Events, Guests, Side, Note, Language.
Rows are always in English, whichever language the guest used.

---

## Deploy

### Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo, and accept the
   detected settings (Vite, `npm run build`, output `dist`). `vercel.json` already
   sets long-term caching for the hashed assets.
3. Set `siteUrl` in `wedding.ts` to the URL Vercel gives you (or your custom domain),
   commit, and push. Vercel redeploys automatically.

From the command line instead: `npm i -g vercel && vercel --prod`.

### Netlify

1. Push to GitHub, then go to [app.netlify.com](https://app.netlify.com) and choose
   **Add new site → Import an existing project**.
2. `netlify.toml` already sets the build command (`npm run build`), publish directory
   (`dist`), Node version and cache headers.
3. Set `siteUrl` to your Netlify URL, commit, and push.

To deploy without Git, run `npm run build` and drag the `dist/` folder onto
[app.netlify.com/drop](https://app.netlify.com/drop).

---

## How it's built

```
src/
  data/wedding.ts        ← all content
  App.tsx                ← section order, gate state, smooth scroll setup
  lib/
    motion.ts            ← GSAP + ScrollTrigger + Lenis, reduced-motion flag, scroll reveals
    music.ts             ← audio fade in/out, pause when hidden
    ics.ts               ← client-side .ics + Google Calendar links
    dates.ts             ← date/time formatting in the wedding time zone
    confetti.ts, toast.ts, guest.ts
  components/
    Gate.tsx             ← opening scene (Shiva & bride hands, language choice)
    Petals.tsx           ← falling petals on a single <canvas>
    Art.tsx              ← real image if present, otherwise the SVG fallback
    Divider, Sparkles, ScrollProgress, MusicToggle, Toast, Icons
    art/                 ← SVG illustrations (divine hands, sky, temple, couple, Ganesh, mandap, baraat…)
  sections/              ← one component per section, plus its CSS
docs/rsvp-apps-script.gs
scripts/make-og.mjs      ← renders og-image.jpg with headless Chrome/Edge
```

**Performance.** Animations touch only `transform` and `opacity`. The petals run on one
canvas using pre-rendered sprites (30 on phones), capped at 2× pixel ratio and paused
when the tab is hidden. On touch devices scrolling stays native; Lenis smooths
wheel/trackpad only. Confetti and Framer Motion's animation features load lazily. The
main bundle is about 134 KB gzipped, and real images lazy-load.

**Accessibility.** With *Reduce motion* turned on in the OS, petals, parallax, pinned
scroll scenes and large movements are switched off. The page becomes a calm, fully
readable layout and the curtains start open. Buttons have labels and the form has an
accessible error message.

**Browsers.** Tested in Chromium at 390 × 844. Targets iOS Safari 15+, Chrome Android,
and WhatsApp's in-app browser (the clipboard copy has a fallback for older WebViews).
