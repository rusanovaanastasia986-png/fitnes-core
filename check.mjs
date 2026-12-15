import assert from 'node:assert/strict'
import { pages } from './src/data.js'
import { chromium } from 'playwright'
import sharp from 'sharp'
import { preview } from 'vite'
const server = await preview({ preview: { host: '127.0.0.1', port: 4173 } })
const browser = await chromium.launch({ channel: 'msedge' })
try {
  const page = await browser.newPage()
  page.setDefaultTimeout(4000)
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  await page.goto(server.resolvedUrls.local[0])
  for (const width of [1440, 390, 768, 320]) {
    await page.setViewportSize({ width, height: 860 })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(800)
    if (width === 390 || width === 1440)
      await sharp(await page.screenshot())
        .resize(Math.min(width, 870))
        .toFile(width + '.jpg')
    await page.locator('.controls button').last().click()
    for (const { path } of [...pages.slice(1), pages[0]]) {
      if (width < 1024) await page.locator('header button').click()
      await page.locator('header nav a[href="' + path + '"]').click()
      await page.waitForURL((url) => url.pathname === path)
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, path)
      assert.equal(await page.locator('header').count(), 1)
      if (path === '/membership') {
        await page.locator('.featured a').click()
        await page.locator('form button').click()
        assert.equal(await page.locator('[role=alert]').count(), 2)
        assert.match(await page.locator('textarea').inputValue(), /PRO/)
        await page.locator('input').first().fill('Анна')
        await page.locator('input').last().fill('+7 900 000 00 00')
        await page.locator('form button').click()
        await page.locator('[role=status]').waitFor()
      }
    }
    console.log(width, 'OK')
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  await server.close()
}
