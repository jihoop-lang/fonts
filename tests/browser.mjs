import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { join } from 'node:path'

const { chromium } = createRequire(import.meta.url)('playwright-core')
const browser = await chromium.launch(process.env.CHROME ? {executablePath: process.env.CHROME} : {channel: 'chrome'})
const origin = 'http://127.0.0.1'
const errors = []

// Serve each tree from disk, including the different paths to the font license.
async function specimen(options) {
  const page = await browser.newPage(options)
  page.on('pageerror', e => errors.push(e.message))
  page.on('requestfailed', r => errors.push(r.url()))
  await page.route('**/*', route => {
    const url = new URL(route.request().url())
    const [, tree, name] = url.pathname.split('/')
    if (url.origin !== origin) return route.abort()
    if (url.pathname === '/OFL.txt') return route.fulfill({path: 'OFL.txt'})
    if (tree !== 'fonts' && tree !== 'specimen') return route.abort()
    return route.fulfill({path: join(tree === 'fonts' ? process.argv[2] : 'specimen', name)})
  })
  await page.context().setOffline(true)
  return page
}

async function layout() {
  const page = await specimen({javaScriptEnabled: false})
  const editor = page.locator('textarea')
  for (const [width, height] of [[320,640], [375,812], [768,1024], [1440,901]]) {
    await page.setViewportSize({width, height})
    await page.goto(origin + '/specimen/index.html#test')
    await page.evaluate(() => document.fonts.ready)
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Page fits at ' + width)
    assert(await editor.evaluate(e => e.scrollHeight <= e.clientHeight), 'Default sample fits at ' + width)
    await page.locator('#s70').check()
    assert(await editor.evaluate(e => e.offsetHeight < innerHeight), 'Large type fits the viewport at ' + width)
    assert.equal(await editor.evaluate(e => getComputedStyle(e).fontSize), '70px')
    await page.locator('#auto').check()
  }
  await page.locator('#ligatures').uncheck()
  await page.locator('#mono').focus()
  for (const id of ['mb', 'mi', 'mbi', 'regular', 'bold', 'mono']) {
    await page.keyboard.press('ArrowRight')
    assert(await page.locator('#' + id).isChecked())
    const mono = id.startsWith('m')
    const style = await editor.evaluate(e => {
      const s = getComputedStyle(e)
      return [s.fontFamily.includes('Mono,'), s.fontWeight, s.fontStyle, s.fontVariantLigatures]
    })
    assert.deepEqual(style, [mono, ['mb','mbi','bold'].includes(id) ? '700' : '400',
      ['mi','mbi'].includes(id) ? 'italic' : 'normal', mono ? 'none' : 'normal'])
    assert.equal(await page.locator('#ligatures').isVisible(), mono)
  }
  assert(!await page.locator('#ligatures').isChecked())
  assert.equal(await page.locator('#faces p a').evaluate(a => a.pathname), '/OFL.txt')
  await page.goto(origin + '/fonts/index.html#poster')
  assert.equal(await page.locator('#faces p a').evaluate(a => a.pathname), '/fonts/OFL.txt')
  assert(await page.locator('#poster').isVisible())
  assert(await editor.isHidden())
  await page.close()
  console.log('Offline sample, large sizes, keyboard controls and standalone poster passed')
}

try {
  await layout()
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
