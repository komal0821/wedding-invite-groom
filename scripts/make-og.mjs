// Generates public/images/og-image.jpg (1200×630 WhatsApp / social preview)
// from the names and date in src/data/wedding.ts.
//
//   npm run og
//
// Needs Node 22.6+ and Chrome, Edge or Chromium installed
// (set CHROME_PATH if it isn't found automatically).
import { spawn } from 'node:child_process'
import { existsSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { wedding } from '../src/data/wedding.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'public', wedding.meta.ogImage.replace(/^\//, ''))

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean)
const browser = candidates.find((p) => existsSync(p))
if (!browser) {
  console.error('No Chrome/Edge found. Set CHROME_PATH=/path/to/chrome and retry.')
  process.exit(1)
}

const date = new Intl.DateTimeFormat('en-IN', {
  timeZone: wedding.timeZone,
  day: 'numeric',
  month: 'long',
  year: 'numeric',
}).format(new Date(wedding.weddingDate))
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

const dome = (cx, base, w, h) =>
  `M${cx - w / 2} ${base}C${cx - w / 2 - 4} ${base - h * 0.55} ${cx - w * 0.15} ${base - h * 0.8} ${cx} ${base - h}C${cx + w * 0.15} ${base - h * 0.8} ${cx + w / 2 + 4} ${base - h * 0.55} ${cx + w / 2} ${base}Z`

const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Montserrat:wght@500&family=Tiro+Devanagari+Hindi&family=Amita:wght@700&display=block" rel="stylesheet">
<style>
  html,body{margin:0;width:1200px;height:630px;overflow:hidden}
  body{position:relative;background:linear-gradient(180deg,#2a1018 0%,#4a1d2a 40%,#8a5a60 70%,#c9a28e 88%,#e8d2b4 100%);font-family:Montserrat,sans-serif}
  .sun{position:absolute;left:50%;bottom:-260px;width:760px;height:760px;margin-left:-380px;border-radius:50%;
       background:radial-gradient(closest-side,#fbf3e2,rgba(241,223,184,.85) 30%,rgba(236,210,168,0) 100%)}
  .frame{position:absolute;inset:22px;border:2px solid #b8955a;border-radius:6px}
  .frame::after{content:'';position:absolute;inset:8px;border:1px solid rgba(220,197,154,.6);border-radius:3px}
  svg.temple{position:absolute;left:0;right:0;bottom:0;width:100%;height:auto}
  .copy{position:absolute;inset:56px 0 auto;text-align:center;color:#f3e9d2}
  .shubh{font-family:'Tiro Devanagari Hindi',serif;font-size:28px;color:#dcc59a;letter-spacing:.1em}
  .names{font-family:'Great Vibes',cursive;font-size:124px;line-height:1.1;margin:4px 0 0;
         background:linear-gradient(180deg,#fbf3e2,#dcc59a 55%,#b8955a);-webkit-background-clip:text;color:transparent;
         filter:drop-shadow(0 4px 18px rgba(255,220,150,.35))}
  .amp{color:#e3c1c1;-webkit-text-fill-color:#e3c1c1;font-size:92px}
  .hindi{font-family:'Amita',serif;font-size:40px;color:#f3e9d2;margin-top:2px}
  .date{font-size:22px;letter-spacing:.3em;text-transform:uppercase;color:#dcc59a;margin-top:10px}
</style></head><body>
<div class="sun"></div>
<svg class="temple" viewBox="0 0 1200 230" preserveAspectRatio="xMidYMax meet">
  <path d="M0 230v-40c160-40 380-56 600-56s440 16 600 56v40z" fill="#2a1018"/>
  <g fill="#5a2a36" stroke="#dcc59a" stroke-opacity=".5">
    <path d="M150 200l30-36h840l30 36z"/>
    ${[200, 380, 820, 1000].map((x) => `<path d="M${x - 22} 200v-60q22-8 44 0v60z"/>`).join('')}
    <rect x="460" y="86" width="280" height="80"/>
    <rect x="510" y="52" width="180" height="34"/>
    <rect x="300" y="120" width="110" height="46"/><rect x="790" y="120" width="110" height="46"/>
    ${[[600, 40, 26], [520, 52, 14], [680, 52, 14], [355, 120, 16], [845, 120, 16]].map(([x, y, r]) => `<path d="M${x - r} ${y}a${r} ${r} 0 0 1 ${2 * r} 0z"/>`).join('')}
  </g>
  <g fill="#5a2a36">${Array.from({ length: 64 }, (_, i) => `<path d="M${186 + i * 13} 164v-4q4-6 8 0v4z"/>`).join('')}</g>
  <g fill="#f0dcae" opacity=".75">${[480, 520, 560, 620, 660, 700].map((x) => `<path d="M${x} 160v-22a8 8 0 0 1 16 0v22z"/>`).join('')}</g>
  <path d="M600 14v-14" stroke="#dcc59a" stroke-width="2"/><path d="M600 0c10 3 20-3 30 2l-6 8 6 8c-10-5-20 1-30-2z" fill="#c8792f"/>
</svg>
<div class="frame"></div>
<div class="copy">
  <div class="shubh">॥ शुभ विवाह ॥ &nbsp;·&nbsp; पधारो म्हारे देस</div>
  <div class="names">${esc(wedding.bride.name.en)} <span class="amp">&amp;</span> ${esc(wedding.groom.name.en)}</div>
  <div class="hindi">${esc(wedding.bride.name.hi)} संग ${esc(wedding.groom.name.hi)}</div>
  <div class="date">${esc(date)}</div>
</div>
</body></html>`

const tmp = mkdtempSync(join(tmpdir(), 'og-'))
const page = join(tmp, 'og.html')
writeFileSync(page, html)

const port = 9400 + Math.floor(Math.random() * 300)
const proc = spawn(browser, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${join(tmp, 'profile')}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

try {
  let target
  for (let i = 0; i < 60 && !target; i++) {
    try {
      target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page')
    } catch {}
    if (!target) await sleep(250)
  }
  if (!target) throw new Error('Browser did not start')
  const ws = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((r) => ws.addEventListener('open', r))
  let id = 0
  const pending = new Map()
  ws.addEventListener('message', (e) => {
    const msg = JSON.parse(e.data)
    pending.get(msg.id)?.(msg)
  })
  const send = (method, params = {}) =>
    new Promise((r) => {
      pending.set(++id, r)
      ws.send(JSON.stringify({ id, method, params }))
    })

  await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false })
  await send('Page.navigate', { url: 'file:///' + page.replace(/\\/g, '/') })
  await sleep(1500)
  await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => 1)', awaitPromise: true })
  await sleep(300)
  const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 88 })
  writeFileSync(out, Buffer.from(shot.result.data, 'base64'))
  console.log('✓ wrote', out)
  ws.close()
} finally {
  proc.kill()
  await sleep(300)
  try {
    rmSync(tmp, { recursive: true, force: true })
  } catch {}
}
