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

async function loadPage(width, height) {
  const page = await browser.newPage()
  const failed = []
  const badResponses = []
  page.on('requestfailed', (request) => {
    if (request.resourceType() === 'image') failed.push(request.url())
  })
  page.on('response', (response) => {
    if (response.request().resourceType() === 'image' && response.status() >= 400) {
      badResponses.push({ status: response.status(), url: response.url() })
    }
  })
  await page.setViewport({ width, height, deviceScaleFactor: 1 })
  await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 })
  await page.evaluate(async () => {
    await document.fonts.ready
    const step = Math.round(innerHeight * 0.7)
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 120))
    }
    window.scrollTo(0, 0)
    await new Promise((r) => setTimeout(r, 700))
    await Promise.race([
      Promise.all(
        [...document.images].map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.addEventListener('load', resolve, { once: true })
                img.addEventListener('error', resolve, { once: true })
              }),
        ),
      ),
      new Promise((r) => setTimeout(r, 12000)),
    ])
    await new Promise((r) => setTimeout(r, 1000))
  })
  return { page, failed, badResponses }
}

const { page: desktop, failed, badResponses } = await loadPage(1440, 1000)
await desktop.screenshot({ path: path.join(outDir, 'desktop2-hero.png') })

const sections = [
  ['servicios', 'desktop2-services'],
  ['portafolio', 'desktop2-projects'],
  ['proceso', 'desktop2-process'],
  ['contacto', 'desktop2-footer'],
]
for (const [id, name] of sections) {
  await desktop.evaluate((sectionId) => {
    document.querySelector(`#${sectionId}`)?.scrollIntoView({ block: 'start' })
  }, id)
  await desktop.evaluate(() => new Promise((r) => setTimeout(r, 1500)))
  await desktop.screenshot({ path: path.join(outDir, `${name}.png`) })
}
await desktop.evaluate(() => {
  const h2 = [...document.querySelectorAll('h2')].find((n) => n.textContent.includes('el mismo idioma'))
  h2?.scrollIntoView({ block: 'center' })
})
await desktop.evaluate(() => new Promise((r) => setTimeout(r, 1500)))
await desktop.screenshot({ path: path.join(outDir, 'desktop2-testimonial.png') })

await desktop.evaluate(() => {
  const h2 = [...document.querySelectorAll('h2')].find((n) => n.textContent.includes('Decinos si este es'))
  h2?.scrollIntoView({ block: 'center' })
})
await desktop.evaluate(() => new Promise((r) => setTimeout(r, 1500)))
await desktop.screenshot({ path: path.join(outDir, 'desktop2-diagnostic.png') })

await desktop.evaluate(() => window.scrollTo(0, 0))
await desktop.evaluate(() => new Promise((r) => setTimeout(r, 500)))
await desktop.screenshot({ path: path.join(outDir, 'desktop2-full.png'), fullPage: true })

const imageState = await desktop.evaluate(() => ({
  images: [...document.images].map((img) => ({
    src: img.currentSrc.slice(0, 120),
    w: img.naturalWidth,
    h: img.naturalHeight,
    complete: img.complete,
    opacity: getComputedStyle(img).opacity,
  })),
  scrollWidth: document.documentElement.scrollWidth,
  scrollHeight: document.documentElement.scrollHeight,
}))

const mobileData = await loadPage(390, 844)
const mobile = mobileData.page
await mobile.screenshot({ path: path.join(outDir, 'mobile2-hero.png') })

const mobileSections = [
  ['servicios', 'mobile2-services'],
  ['portafolio', 'mobile2-projects'],
  ['proceso', 'mobile2-process'],
  ['contacto', 'mobile2-footer'],
]
for (const [id, name] of mobileSections) {
  await mobile.evaluate((sectionId) => {
    document.querySelector(`#${sectionId}`)?.scrollIntoView({ block: 'start' })
  }, id)
  await mobile.evaluate(() => new Promise((r) => setTimeout(r, 1500)))
  await mobile.screenshot({ path: path.join(outDir, `${name}.png`) })
}
await mobile.evaluate(() => {
  const h2 = [...document.querySelectorAll('h2')].find((n) => n.textContent.includes('el mismo idioma'))
  h2?.scrollIntoView({ block: 'start' })
})
await mobile.evaluate(() => new Promise((r) => setTimeout(r, 1500)))
await mobile.screenshot({ path: path.join(outDir, 'mobile2-testimonial.png') })

await mobile.evaluate(() => window.scrollTo(0, 0))
await mobile.evaluate(() => new Promise((r) => setTimeout(r, 500)))
await mobile.screenshot({ path: path.join(outDir, 'mobile2-full.png'), fullPage: true })

const mobileLayout = await mobile.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  innerWidth,
  scrollHeight: document.documentElement.scrollHeight,
  heroHeight: document.querySelector('section')?.getBoundingClientRect().height,
  failedImages: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.currentSrc),
}))

await browser.close()
console.log(
  JSON.stringify(
    { failed, badResponses, imageState, mobileLayout, mobileFailed: mobileData.failed, mobileBadResponses: mobileData.badResponses },
    null,
    2,
  ),
)
