import { expect, test } from '@playwright/test'

test('the phone stop label belongs to Toronto all the way to its right edge', async ({ page }) => {
  await page.goto('/#hero')
  await page.evaluate(() => document.fonts.ready)
  const stop = page.getByRole('button', { name: 'Show Toronto' })
  for (const width of [320, 337, 350, 360, 375, 390, 412]) {
    await page.setViewportSize({ width, height: 800 })
    expect(await stop.evaluate(button => {
      const b = button.getBoundingClientRect()
      const replay = document.querySelector('.intro-replay')!.getBoundingClientRect()
      return replay.left >= b.right && document.elementFromPoint(b.right - 2, b.y + b.height / 2)?.closest('button') === button
    }), 'Hit area at ' + width + 'px').toBe(true)
  }
})

test('the small laptop menu, selected job and district stay clear of the header', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 1024, height: 768 })
  await page.goto('/#experience')
  await expect(page.getByRole('button', { name: 'Menu' })).toBeVisible()
  for (const district of ['Watson', 'Heywood', 'Westbrook', 'City Center']) {
    const pin = page.getByRole('button', { name: new RegExp('^' + district + ':') })
    await pin.click()
    await expect(pin).toHaveAttribute('aria-pressed', 'true')
    await expect.poll(() => page.evaluate(() => {
      const bar = document.querySelector('header')!.getBoundingClientRect().bottom
      return ['.pin[aria-pressed="true"]', '.job[data-open] h3'].every(selector => {
        const b = document.querySelector(selector)!.getBoundingClientRect()
        return b.top >= bar && b.bottom <= innerHeight
      })
    })).toBe(true)
  }
})

test('arrow keys change stops and Replay returns to the City Center opening', async ({ page }) => {
  await page.goto('/#hero')
  const japan = page.getByRole('button', { name: 'Show Japantown' })
  await page.getByRole('button', { name: 'Show City Center' }).press('ArrowRight')
  await expect(japan).toBeFocused()
  await expect(japan).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.skyline[data-city=Japantown]')).toHaveAttribute('data-lit')
  await page.getByRole('button', { name: 'Replay intro' }).click()
  await expect(page.getByRole('button', { name: 'Show City Center' })).toHaveAttribute('aria-pressed', 'true')
  await page.keyboard.press('Escape')
  await expect(page.locator('.plaza')).toHaveCount(0)
  await expect(page.locator('.skyline')).toHaveAttribute('data-city', 'City Center')
})

test('data saver suppresses the optional street lights and rain', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'connection', { value: { saveData: true } }))
  await page.goto('/')
  await page.getByRole('button', { name: 'Show Japantown' }).click()
  await expect(page.locator('.skyline[data-city=Japantown]')).toHaveCount(1)
  await expect(page.locator('.weather, .skyline[data-lit]')).toHaveCount(0)
})
