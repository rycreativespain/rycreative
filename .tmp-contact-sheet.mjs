import puppeteer from 'puppeteer-core'

const ids = [
  'photo-1561070791-2526d30994b5',
  'photo-1541462608143-67571c6738dd',
  'photo-1626785774573-4b799315345d',
  'photo-1611926653458-09294b3142bf',
  'photo-1634942537034-2531766767d1',
  'photo-1600508774634-4e11d34730e2',
  'photo-1558655146-9f40138edfeb',
  'photo-1558655146-d09347e92766',
  'photo-1523726491678-bf852e717f6a',
  'photo-1531403009284-440f080d1e12',
  'photo-1586717791821-3f44a563fa4c',
  'photo-1581291518857-4e27b48ff24e',
  'photo-1519389950473-47ba0277781c',
  'photo-1559028012-481c04fa702d',
  'photo-1467232004584-a241de8bcf5d',
  'photo-1499951360447-b19be8fe80f5',
  'photo-1551288049-bebda4e38f71',
  'photo-1551434678-e076c223a692',
  'photo-1504384308090-c894fdcc538d',
  'photo-1524758631624-e2822e304c36',
  'photo-1545235617-9465d2a55698',
  'photo-1517842645767-c639042777db',
  'photo-1531492746076-161ca9bcad58',
  'photo-1529078155058-5d716f45d604',
  'photo-1600106911140-6f0a92a121b1',
  'photo-1598301257982-0cf014dabbcd',
  'photo-1522199755839-a2bacb67c546',
  'photo-1504384764586-bb4cdc1707b0',
  'photo-1517245386807-bb43f82c33c4',
  'photo-1556761175-b413da4baf72',
]

const html = `<!doctype html><html><head><style>
  body{margin:0;background:#111;font-family:system-ui;color:#fff}
  .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:8px}
  figure{margin:0;background:#222;border-radius:6px;overflow:hidden}
  img{display:block;width:100%;height:220px;object-fit:cover;background:#333}
  figcaption{font-size:12px;padding:6px;line-height:1.4;word-break:break-all}
</style></head><body><div class="grid">
${ids
  .map(
    (id) =>
      `<figure><img src="https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&h=400&q=70"><figcaption>${id.replace('photo-', '')}</figcaption></figure>`,
  )
  .join('')}
</div></body></html>`

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
})
const page = await browser.newPage()
await page.setViewport({ width: 1400, height: 1000 })
await page.setContent(html, { waitUntil: 'networkidle2', timeout: 120000 })
await page.evaluate(async () => {
  for (const img of document.images) img.loading = 'eager'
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
    new Promise((r) => setTimeout(r, 30000)),
  ])
  await new Promise((r) => setTimeout(r, 1000))
})
await page.screenshot({ path: 'C:/Users/yasdiel/AppData/Local/Temp/opencode/nodo-shots/contact-sheet.png', fullPage: true })
const state = await page.evaluate(() =>
  [...document.images].map((img) => ({
    id: img.src.match(/photo-[^?]+/)?.[0],
    complete: img.complete,
    w: img.naturalWidth,
  })),
)
await browser.close()
console.log(JSON.stringify(state, null, 2))
