import { expect, test } from '@playwright/test'

test('small phones keep Replay reachable without a city selector', async ({ page }) => {
  await page.goto('/#hero')
  await page.evaluate(() => document.fonts.ready)
  const replay = page.getByRole('button', { name: 'Replay intro' })
  await expect(page.getByRole('group', { name: 'City view' })).toHaveCount(0)
  for (const width of [320, 337, 350, 360, 375, 390, 412]) {
    await page.setViewportSize({ width, height: 800 })
    await expect(replay).toBeInViewport()
    await replay.click({ trial: true })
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

test('arrow keys leave City Center in place and the train can replay', async ({ page }) => {
  await page.goto('/#hero')
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('.skyline')).toHaveAttribute('data-city', 'City Center')
  await page.getByRole('button', { name: 'Replay intro' }).click()
  await expect(page.locator('.plaza video')).toBeAttached()
  await page.keyboard.press('Escape')
  await expect(page.locator('.plaza')).toHaveCount(0)
  await expect(page.locator('.skyline')).toHaveAttribute('data-city', 'City Center')
})

test('data saver suppresses the City Center motion and rain', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'connection', { value: { saveData: true } }))
  await page.goto('/')
  await expect(page.locator('.skyline img')).toHaveAttribute('src', '/assets/express/window.webp')
  await expect(page.locator('.weather, .window-view[src], .plaza')).toHaveCount(0)
})
