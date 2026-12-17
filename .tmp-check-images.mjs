import puppeteer from 'puppeteer-core'

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
})
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 1000 })
await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle2', timeout: 60000 })
await page.evaluate(async () => {
  document.querySelector('#portafolio')?.scrollIntoView({ block: 'start' })
  await new Promise((r) => setTimeout(r, 3000))
  for (const img of document.images) img.loading = 'eager'
  await new Promise((r) => setTimeout(r, 5000))
})
const state = await page.evaluate(() => ({
  scrollY,
  images: [...document.images].map((img) => ({
    src: img.currentSrc.slice(0, 100),
    w: img.naturalWidth,
    complete: img.complete,
    loading: img.loading,
    rect: img.getBoundingClientRect().toJSON(),
  })),
}))
await page.screenshot({ path: 'C:/Users/yasdiel/AppData/Local/Temp/opencode/nodo-shots/projects-wait.png' })
await page.evaluate(async () => {
  document.querySelector('#servicios')?.scrollIntoView({ block: 'start' })
  await new Promise((r) => setTimeout(r, 1500))
})
await page.screenshot({ path: 'C:/Users/yasdiel/AppData/Local/Temp/opencode/nodo-shots/services-wait.png' })
await browser.close()
console.log(JSON.stringify(state, null, 2))
