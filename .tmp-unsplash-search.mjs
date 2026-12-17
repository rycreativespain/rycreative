import puppeteer from 'puppeteer-core'

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
})
const page = await browser.newPage()
await page.goto('https://unsplash.com/', { waitUntil: 'domcontentloaded', timeout: 60000 })
const queries = [
  'brand identity stationery',
  'logo design sketch',
  'brandbook design',
  'branding mockup',
  'software dashboard design',
  'ui ux designer workspace',
  'graphic design print',
]
const out = {}
for (const query of queries) {
  const data = await page.evaluate(async (q) => {
    try {
      const res = await fetch(
        `https://unsplash.com/napi/search/photos?query=${encodeURIComponent(q)}&per_page=12&page=1`,
      )
      if (!res.ok) return { error: res.status }
      const json = await res.json()
      return json.results.map((item) => ({
        id: item.id,
        alt: item.alt_description || item.description,
        color: item.color,
        width: item.width,
        height: item.height,
        premium: item.premium,
        plus: item.plus,
        user: item.user?.name,
        raw: item.urls?.raw?.slice(0, 160),
        regular: item.urls?.regular?.slice(0, 160),
      }))
    } catch (err) {
      return { error: String(err) }
    }
  }, query)
  out[query] = data
}
await browser.close()
console.log(JSON.stringify(out, null, 2))
