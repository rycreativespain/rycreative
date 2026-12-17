import puppeteer from 'puppeteer-core'

const ids = [
  'photo-1493421419110-74f4e85ba126',
  'photo-1572044162444-ad60f128bdea',
  'photo-1595675024853-0f3ec9098ac7',
  'photo-1546548970-71785318a17b',
  'photo-1598440947619-2c35fc9aa908',
  'photo-1611930022073-b7a4ba5fcccd',
  'photo-1610701596007-11502861dcfa',
  'photo-1611224923853-80b023f02d71',
  'photo-1636622433525-127afdf3662d',
  'photo-1613909207039-6b173b755cc1',
  'photo-1600697395543-ef3ee6e9af7b',
  'photo-1564584217132-2271feaeb3c5',
  'photo-1556228578-8c89e6adf883',
  'photo-1523726491678-bf852e717f6a',
  'photo-1531403009284-440f080d1e12',
  'photo-1581291518857-4e27b48ff24e',
  'photo-1586717791821-3f44a563fa4c',
  'photo-1559028012-481c04fa702d',
  'photo-1558655146-d09347e92766',
  'photo-1558655146-9f40138edfeb',
  'photo-1561070791-2526d30994b5',
  'photo-1541462608143-67571c6738dd',
  'photo-1521737711867-e3b97375f902',
  'photo-1519389950473-47ba0277781c',
  'photo-1499951360447-b19be8fe80f5',
  'photo-1460925895917-afdab827c52f',
  'photo-1512941937669-90a1b58e7e9c',
  'photo-1600106911140-6f0a92a121b1',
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
  await new Promise((r) => setTimeout(r, 1500))
})
await page.screenshot({ path: 'C:/Users/yasdiel/AppData/Local/Temp/opencode/nodo-shots/contact-sheet-2.png', fullPage: true })
const state = await page.evaluate(() =>
  [...document.images].map((img) => ({
    id: img.src.match(/photo-[^?]+/)?.[0],
    complete: img.complete,
    w: img.naturalWidth,
  })),
)
await browser.close()
console.log(JSON.stringify(state, null, 2))
