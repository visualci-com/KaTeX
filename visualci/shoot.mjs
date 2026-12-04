// Fork only: screenshot each page in visualci/pages for VisualCI, after
// KaTeX's fonts have loaded.
import { mkdirSync, readdirSync } from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'

const out = path.resolve(process.argv[2])
const pages = path.join(import.meta.dirname, 'pages')
mkdirSync(out, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 980, height: 600 }, deviceScaleFactor: 1 })
for (const file of readdirSync(pages).filter(name => name.endsWith('.html')).sort()) {
  await page.goto(pathToFileURL(path.join(pages, file)).href) // eslint-disable-line no-await-in-loop
  await page.evaluate(() => document.fonts.ready) // eslint-disable-line no-await-in-loop
  await page.screenshot({ path: path.join(out, file.replace('.html', '.png')), fullPage: true }) // eslint-disable-line no-await-in-loop
}

await browser.close()
