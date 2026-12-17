import puppeteer from 'puppeteer-core'

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
})
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 1200 })
const queries = ['brand-identity', 'logo-design', 'branding-stationery', 'graphic-design', 'dashboard-design', 'ux-design']
const out = {}
for (const slug of queries) {
  try {
    await page.goto(`https://unsplash.com/s/photos/${slug}`, { waitUntil: 'networkidle2', timeout: 60000 })
    await page.evaluate(async () => {
      await new Promise((r) => setTimeout(r, 1000))
      window.scrollTo(0, 1600)
      await new Promise((r) => setTimeout(r, 1200))
    })
    const images = await page.evaluate(() =>
      [...document.querySelectorAll('img')]
        .map((img) => ({
          src: img.currentSrc || img.src,
          alt: img.alt,
          w: img.naturalWidth,
          h: img.naturalHeight,
        }))
        .filter((img) => img.src.includes('images.unsplash.com') && img.w > 100)
        .slice(0, 30),
    )
    out[slug] = images
  } catch (err) {
    out[slug] = { error: String(err) }
  }
}
await browser.close()
console.log(JSON.stringify(out, null, 2))
