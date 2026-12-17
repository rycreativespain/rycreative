import puppeteer from 'puppeteer-core'
import path from 'node:path'

const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const outDir = 'C:/Users/yasdiel/AppData/Local/Temp/opencode/nodo-shots'
const url = 'http://127.0.0.1:5173/'

const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--font-render-hinting=none'],
})

const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 })
await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 })
await page.evaluate(async () => {
  await document.fonts.ready
  window.scrollTo(0, 0)
  await new Promise((r) => setTimeout(r, 1400))
})
await page.screenshot({ path: path.join(outDir, 'desktop-hero.png') })

const sections = [
  ['servicios', 'desktop-services'],
  ['portafolio', 'desktop-projects'],
  ['proceso', 'desktop-process'],
  ['contacto', 'desktop-footer'],
]

for (const [id, name] of sections) {
  const el = await page.$(`#${id}`)
  if (el) {
    await el.evaluate((node) => node.scrollIntoView({ block: 'start' }))
    await page.evaluate(() => new Promise((r) => setTimeout(r, 900)))
    await page.screenshot({ path: path.join(outDir, `${name}.png`) })
  }
}

// Testimonial has no id, capture by scroll position
await page.evaluate(() => {
  const h2 = [...document.querySelectorAll('h2')].find((node) =>
    node.textContent.includes('el mismo idioma'),
  )
  h2?.scrollIntoView({ block: 'center' })
})
await page.evaluate(() => new Promise((r) => setTimeout(r, 900)))
await page.screenshot({ path: path.join(outDir, 'desktop-testimonial.png') })

// Diagnostic
await page.evaluate(() => {
  const h2 = [...document.querySelectorAll('h2')].find((node) =>
    node.textContent.includes('Decinos si este es'),
  )
  h2?.scrollIntoView({ block: 'center' })
})
await page.evaluate(() => new Promise((r) => setTimeout(r, 900)))
await page.screenshot({ path: path.join(outDir, 'desktop-diagnostic.png') })

// Full page
await page.evaluate(() => window.scrollTo(0, 0))
await page.evaluate(() => new Promise((r) => setTimeout(r, 700)))
await page.screenshot({ path: path.join(outDir, 'desktop-full.png'), fullPage: true })

// Mobile
const mobile = await browser.newPage()
await mobile.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 })
await mobile.goto(url, { waitUntil: 'networkidle2', timeout: 60000 })
await mobile.evaluate(async () => {
  await document.fonts.ready
  window.scrollTo(0, 0)
  await new Promise((r) => setTimeout(r, 1400))
})
await mobile.screenshot({ path: path.join(outDir, 'mobile-hero.png') })
await mobile.screenshot({ path: path.join(outDir, 'mobile-full.png'), fullPage: true })

const logs = await page.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  innerWidth,
  scrollHeight: document.documentElement.scrollHeight,
  images: [...document.images].map((img) => ({
    src: img.currentSrc.slice(0, 90),
    w: img.naturalWidth,
    complete: img.complete,
  })),
}))

await browser.close()
console.log(JSON.stringify(logs, null, 2))
