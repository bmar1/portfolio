import { test, expect, type Page } from '@playwright/test'

const film = /\/assets\/express\/ride(?:-tall(?:-4k)?)?(?:-glass)?\.mp4(?:\?.*)?$/
const intro = '#hero .plaza'

function watchFilm(page: Page) {
  const requests: string[] = []
  page.on('request', request => { if (film.test(request.url())) requests.push(request.url()) })
  return requests
}

test('a phone visitor can skip by keyboard, replay and dismiss without a repeat on reload', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const video = page.locator(`${intro} video`)
  await expect(video).toHaveJSProperty('muted', true)
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentSrc)).toMatch(/\/ride-tall\.mp4$/)
  const skip = page.getByRole('button', { name: 'Skip intro' })
  await expect(skip).toBeInViewport()
  await skip.press('Enter')
  await expect(page.locator(intro)).toHaveCount(0, { timeout: 1500 })

  const replay = page.getByRole('button', { name: 'Replay intro' })
  await replay.click()
  await expect(skip).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.locator(intro)).toHaveCount(0, { timeout: 1500 })

  const requests = watchFilm(page)
  await page.reload()
  await expect(replay).toBeVisible()
  await expect(page.locator(intro)).toHaveCount(0)
  expect(requests).toEqual([])
})

test('the opening plays to completion and Motion off cancels a replay', async ({ page }) => {
  // Observe the real media event even if the element disappears between test polls.
  await page.addInitScript(() => {
    document.addEventListener('ended', event => {
      const clip = event.target
      if (clip instanceof HTMLVideoElement && clip.closest('.plaza') && clip.currentTime > 0) {
        document.documentElement.dataset.filmEnded = 'true'
      }
    }, true)
  })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const video = page.locator(`${intro} video`)
  await expect(page.locator('html')).toHaveAttribute('data-film-ended', 'true', { timeout: 10_000 })
  await expect(page.locator(intro)).toHaveCount(0, { timeout: 3500 })
  await page.getByRole('button', { name: 'Replay intro' }).click()
  await expect(video).toBeAttached()
  await page.getByRole('button', { name: 'Motion', exact: true }).click()
  await expect(page.locator(intro)).toHaveCount(0, { timeout: 1500 })
  await expect(page.getByRole('button', { name: 'Replay intro' })).toHaveCount(0)
})

test('the phone heading starts at the wordmark in the last 501 frame', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const video = page.locator(`${intro} video`)
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.videoWidth)).toBeGreaterThan(0)
  const title = await video.evaluate(async (clip: HTMLVideoElement) => {
    await document.fonts.ready
    const box = clip.getBoundingClientRect()
    // Centered object-fit: cover crops the sides on taller phones.
    const width = Math.max(box.width, box.height * clip.videoWidth / clip.videoHeight)
    clip.dispatchEvent(new Event('ended'))
    return {
      x: box.left + box.width / 2 + .025 * width,
      y: box.top + box.height / 2,
      width: .81 * width,
    }
  })
  const heading = await page.locator(`${intro}[data-transfer] ~ .hero-x__copy h1`).evaluate(mark => {
    // Measure the first animation frame regardless of browser scheduling.
    for (const motion of mark.getAnimations()) {
      motion.pause()
      motion.currentTime = 0
    }
    const box = mark.getBoundingClientRect()
    return { x: box.left + box.width / 2, y: box.top + box.height / 2, width: box.width }
  })
  expect(Math.abs(heading.x - title.x)).toBeLessThan(1)
  expect(Math.abs(heading.y - title.y)).toBeLessThan(1)
  expect(Math.abs(heading.width - title.width)).toBeLessThan(1)
})

test('contact navigation is usable while the opening is playing', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await expect(page.locator(`${intro} video`)).toBeAttached()
  const contact = page.getByRole('navigation').getByRole('link', { name: 'Contact' })
  await contact.evaluate(link => {
    link.addEventListener('pointerdown', () => {
      if (document.querySelector('.plaza')) link.setAttribute('data-during-intro', 'true')
    }, { once: true })
  })
  await contact.click()
  await expect(contact).toHaveAttribute('data-during-intro', 'true')
  await expect(page.locator(intro)).toHaveCount(0, { timeout: 1500 })
  await expect(page).toHaveURL(/#contact$/)
  await expect(page.locator('#contact')).toBeInViewport()
})

for (const reason of ['deep link', 'reduced motion', 'data saver']) {
  test(`${reason} bypasses the opening without fetching video`, async ({ page }) => {
    if (reason === 'reduced motion') await page.emulateMedia({ reducedMotion: 'reduce' })
    if (reason === 'data saver') {
      await page.addInitScript(() => Object.defineProperty(navigator, 'connection', { value: { saveData: true } }))
    }
    const requests = watchFilm(page)
    page.on('request', request => {
      if (/\/window(-portrait)?\.mp4$/.test(request.url())) requests.push(request.url())
    })
    await page.goto(reason === 'deep link' ? '/#experience' : '/')
    await expect(page.locator(reason === 'deep link' ? '#experience' : '#hero')).toBeInViewport()
    await expect(page.locator(intro)).toHaveCount(0)
    expect(requests).toEqual([])
  })
}

test('a failed opening video promptly leaves the hero usable', async ({ page }) => {
  await page.route(film, route => route.abort())
  const attempted = page.waitForRequest(film)
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await attempted
  await expect(page.locator(intro)).toHaveCount(0, { timeout: 1500 })
  await expect(page.locator('#hero').getByRole('link', { name: 'Resume' })).toBeInViewport()
})

test('phone users can jump to the 501 map and select a district', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#experience')
  await page.getByRole('link', { name: 'View district map' }).click()
  await expect(page.locator('#districts')).toBeInViewport()
  await page.getByRole('button', { name: 'Watson: Sikh Sparks' }).click()
  const job = page.getByRole('button', { name: /^Sikh Sparks/ })
  await expect(job).toHaveAttribute('aria-expanded', 'true')
  await expect(job).toBeFocused()
})

test('a dense portrait display receives the vertical 4K Signature cut', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const train = page.locator('#hero .plaza video')
  await expect(train).toHaveJSProperty('videoHeight', 3840)
  await expect(train).toHaveJSProperty('videoWidth', 2160)
  await expect(train).toHaveJSProperty('duration', 2.625)
  await page.close()
})

test('desktop Signature uses the 4K train and 4K hero at the approved cadence', async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const train = page.locator('#hero .plaza video')
  await expect(train).toHaveJSProperty('videoWidth', 3840)
  await expect(train).toHaveJSProperty('videoHeight', 2160)
  await expect(train).toHaveJSProperty('duration', 2.625)
  const banner = page.locator('#hero .window-view')
  await expect(banner).toHaveJSProperty('videoWidth', 3840, { timeout: 10000 })
  await expect(banner).toHaveJSProperty('videoHeight', 2160)
  await expect(banner).toHaveJSProperty('duration', 8)
  await expect(banner).toHaveJSProperty('paused', false)
})

test('contact offers direct links with no dialogue or terminal', async ({ page }) => {
  await page.goto('/#contact')
  const card = page.locator('#contact .call__copy')
  await expect(card.locator('#call-address')).toHaveAttribute('href', 'mailto:bilalu4540@gmail.com')
  await expect(card.locator('a')).toHaveCount(4)
  await expect(card.getByRole('button')).toHaveCount(1)
  await expect(page.locator('#contact input, #contact textarea, .call__reply')).toHaveCount(0)
  await expect(page.locator('#contact .holo')).toBeVisible()
})

test('the glass reveal stays in place and pauses the silent city offscreen', async ({ page }) => {
  await page.goto('/?reveal=glass', { waitUntil: 'domcontentloaded' })
  const clip = page.locator(`${intro} video`)
  await expect(clip).toHaveAttribute('src', /-glass\.mp4$/)
  await expect(clip).toHaveJSProperty('duration', 2.25)
  const windowView = page.locator('#hero .window-view')
  await expect(windowView).not.toHaveAttribute('src')
  await expect(page.locator(intro)).toHaveCount(0, { timeout: 6500 })
  await expect(windowView).toHaveJSProperty('loop', true)
  await expect(windowView).toHaveJSProperty('muted', true)
  await expect(windowView).toHaveJSProperty('paused', false)
  await page.evaluate(() => document.querySelector('#contact')!.scrollIntoView({ behavior: 'instant' }))
  await expect(windowView).toHaveJSProperty('paused', true)
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await expect(windowView).toHaveJSProperty('paused', false)
  await page.getByRole('button', { name: 'Motion', exact: true }).click()
  await expect(windowView).toHaveJSProperty('paused', true)
})
