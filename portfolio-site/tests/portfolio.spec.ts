import { test, expect, type Page } from '@playwright/test'

const PHONE = { width: 390, height: 844 }

async function open(page: Page, path = '/') {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  await page.goto(path)
  await page.evaluate(() => document.fonts.ready)
  return errors
}

test('the first screen says who Bilal is, with no boot screen', async ({ page }) => {
  await page.setViewportSize(PHONE)
  await open(page)
  await expect(page.getByRole('heading', { level: 1, name: 'Bilal Umar' })).toBeInViewport()
  await expect(page.locator('#hero').getByRole('link', { name: 'Resume' })).toBeInViewport()
  await expect(page.locator('main #experience + #projects')).toHaveCount(1)
})

test('name, intro, and links are there without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Bilal Umar' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Email me' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Resume' })).toBeVisible()
  await page.close()
})

test('high-density screens use the original skyline detail and a dedicated phone crop', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, deviceScaleFactor: 2, viewport: PHONE })
  await open(page)
  const skyline = page.locator('.skyline img')
  const dimensions = () => skyline.evaluate(async (img: HTMLImageElement) => {
    await img.decode()
    return [img.naturalWidth, img.naturalHeight]
  })
  await expect.poll(dimensions).toEqual([1440, 1885])
  await page.setViewportSize({ width: 1440, height: 900 })
  await expect.poll(dimensions).toEqual([3840, 2160])
  await page.close()
})

test('the phone journey remains reachable with enlarged browser text', async ({ page }) => {
  await page.setViewportSize(PHONE)
  const client = await page.context().newCDPSession(page)
  await client.send('Page.setFontSizes', { fontSizes: { standard: 24 } })
  await open(page)
  await expect(page.locator('html')).toHaveCSS('font-size', '24px')
  for (const button of await page.locator('.journey button, .hero-x__actions a, .site-nav button:visible').all()) {
    const rect = (await button.boundingBox())!
    expect(rect.x).toBeGreaterThanOrEqual(0)
    expect(rect.x + rect.width).toBeLessThanOrEqual(PHONE.width)
  }
  await page.getByRole('button', { name: 'Show Toronto' }).click()
  await expect(page.locator('.locator')).toHaveCount(1)
  await expect(page.locator('.locator')).toContainText('Waterfront')
})

test('the fallback survives a failed script download', async ({ page }) => {
  await page.route(/\/(assets\/index-[^/]+\.js|src\/main\.tsx)$/, (route) => route.abort())
  await page.goto('/')
  if (process.env.PLAYWRIGHT_PREVIEW === '1') {
    await expect(page.locator('script[type="module"][src]')).toHaveAttribute('src', /^\/assets\/index-.*\.js$/)
  }
  await expect(page.getByRole('link', { name: 'Email me' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Resume' })).toHaveAttribute('href', /\.pdf$/)
})

test('the phone menu reaches every section and closes itself', async ({ page }) => {
  await page.setViewportSize(PHONE)
  await open(page)
  const menu = page.getByRole('button', { name: 'Menu' })
  await menu.click()
  await page.keyboard.press('Escape')
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await expect(menu).toBeFocused()
  await menu.click()
  await expect(page.getByRole('navigation').getByRole('link', { name: /Resume/ })).toHaveAttribute('href', /\.pdf$/)
  await page.getByRole('navigation').getByRole('link', { name: 'Projects' }).click()
  await expect(page.locator('#nest')).toBeInViewport()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
})

for (const id of ['about', 'experience', 'projects', 'leadership', 'offgrid', 'contact']) {
  test(`#${id} lands on a cold load and a refresh`, async ({ page }) => {
    await open(page, `/#${id}`)
    await expect(page.locator(`#${id}`)).toBeInViewport()
    await page.reload()
    await expect(page.locator(`#${id}`)).toBeInViewport()
  })
}

test('the map and the role list stay in step', async ({ page }) => {
  await open(page)
  const ops = page.getByRole('button', { name: /^Ontario Public Service/ })
  await expect(ops).toHaveAttribute('aria-expanded', 'true')
  await page.getByText('See the testing workflow').click()
  await expect(page.locator('#ops-story').getByText(/Azure DevOps extension/)).toBeVisible()
  await page.getByRole('button', { name: 'Westbrook: Infotech Research' }).click()
  await expect(page.getByRole('button', { name: /^Infotech/ })).toHaveAttribute('aria-expanded', 'true')
  await expect(ops).toHaveAttribute('aria-expanded', 'false')
})

test('a role links to the matching billboard', async ({ page }) => {
  await open(page)
  await page.getByRole('button', { name: /^Sikh Sparks/ }).click()
  await page.locator('#sikh-sparks').getByRole('link', { name: /Plated/ }).click()
  await expect(page.locator('#plated')).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('#plated')).toBeInViewport()
})

test('billboards swap, and the full story opens and closes by keyboard', async ({ page }) => {
  await open(page, '/#projects')
  await expect(page.locator('#nest')).toHaveAttribute('aria-pressed', 'true')
  await page.getByText('How it works').first().click()
  await expect(page.getByText(/RabbitMQ sends/)).toBeVisible()
  await page.locator('#plated').click()
  const story = page.getByRole('button', { name: 'The full story' })
  await story.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('dialog')).toContainText('TheMealDB')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(story).toBeFocused()
})

test('Back closes a project story before changing the selected billboard', async ({ page }) => {
  await open(page, '/#projects')
  await page.locator('#plated').click()
  const trigger = page.getByRole('button', { name: 'The full story' })
  await trigger.click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.goBack()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(trigger).toBeFocused()
  await expect(page.locator('#plated')).toHaveAttribute('aria-pressed', 'true')
  await page.goBack()
  await expect(page.locator('#nest')).toHaveAttribute('aria-pressed', 'true')
  await page.goForward()
  await expect(page.locator('#plated')).toBeFocused()
  await page.reload()
  await expect(page.locator('#plated')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Visit Plated' })).toBeFocused()
})

test('the workshop waits for its photo and pauses when only controls remain onscreen', async ({ page }) => {
  await page.setViewportSize(PHONE)
  let resume!: () => void
  const delay = new Promise<void>((resolve) => { resume = resolve })
  await page.route('**/reel-room.webp', async (route) => {
    await delay
    await route.continue()
  })
  await open(page, '/#leadership')
  const stage = page.locator('.workshop__stage')
  await stage.scrollIntoViewIfNeeded()
  const requested = page.waitForRequest('**/reel-room.webp')
  await page.getByRole('button', { name: 'Replay workshop' }).click()
  await requested
  await expect(stage.getByRole('img', { name: /together after AWS/ })).toBeVisible()
  resume()
  await expect(stage.getByRole('img', { name: /Students watching/ })).toBeVisible()
  await stage.evaluate((el) => window.scrollBy(0, el.getBoundingClientRect().bottom + 1))
  await expect(page.getByRole('button', { name: 'Resume', exact: true })).toBeVisible()
  await expect(stage.getByRole('img', { name: /Students watching/ })).toBeVisible()
})

test('the workshop starts at the group photo, pauses and keeps the moment across perspectives', async ({ page }) => {
  await open(page, '/#leadership')
  const stops = page.getByRole('group', { name: 'Moments from the workshop' })
  await expect(stops.getByRole('button', { name: 'Everyone' })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'Replay workshop' }).click()
  await page.getByRole('button', { name: 'Pause' }).click()
  for (const name of ['Lab', 'Welcome', 'Everyone']) {
    await stops.getByRole('button', { name }).click()
    await expect(stops.getByRole('button', { name })).toHaveAttribute('aria-pressed', 'true')
  }
  await page.getByRole('button', { name: 'Behind the scenes' }).click()
  await expect(page.getByText(/93 had joined/)).toBeVisible()
  await expect(stops.getByRole('button', { name: 'Everyone' })).toHaveAttribute('aria-pressed', 'true')
})

test('GDG shows its numbers', async ({ page }) => {
  await open(page)
  await expect(page.locator('.before li')).toHaveText(['120+ students per term', '3+ workshops'])
})

test('leadership results and links need no playback', async ({ page }) => {
  await open(page, '/#leadership')
  await expect(page.locator('#leadership').getByRole('link', { name: 'Meetup' })).toBeInViewport()
  await expect(page.getByText(/20\+ certification vouchers/)).toBeVisible()
})

test('the hero states the engineering line, and contact still shows availability', async ({ page }) => {
  await open(page)
  await expect(page.locator('#hero')).toContainText('Backend developer in Toronto.')
  await expect(page.locator('#hero')).toContainText('22 configuration screens')
  await expect(page.locator('.availability:visible')).toBeInViewport()
  await expect(page.locator('#contact')).toContainText('Available Summer 2027')
})

test('replay frames the caption, pauses on layer change and stops behind the header', async ({ page }) => {
  await page.setViewportSize(PHONE)
  await open(page, '/#leadership')
  await page.getByRole('button', { name: 'Replay workshop' }).click()
  const stage = page.locator('.workshop__stage')
  await expect(stage.getByRole('img', { name: /Students watching/ })).toBeVisible()
  await expect(page.locator('.workshop > p')).toBeInViewport({ ratio: .99 })
  await page.getByRole('button', { name: 'Behind the scenes' }).click()
  const resume = page.getByRole('button', { name: 'Resume', exact: true })
  await expect(resume).toBeVisible()
  await expect(stage).toContainText('60 registrations')
  await expect(page.locator('.workshop__scan canvas')).toBeVisible()
  await resume.click()
  await expect(page.getByRole('button', { name: 'Pause' })).toBeVisible()
  await stage.evaluate((el) => window.scrollBy(0, el.getBoundingClientRect().bottom - 50))
  await expect(resume).toBeVisible()
  await page.getByRole('link', { name: 'Bilal Umar', exact: true }).click()
  await expect(page.locator('#hero')).toBeInViewport()
})

test('a late city response cannot override a newer selection; the destination reaches Projects', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await open(page)
  let release!: () => void
  const delay = new Promise<void>((resolve) => { release = resolve })
  await page.route('**/japantown-hd.webp', async (route) => {
    await delay
    await route.continue()
  })
  await page.getByRole('button', { name: 'Show Japantown' }).click()
  await page.getByRole('button', { name: 'Show Toronto' }).click()
  await expect(page.locator('.street-sign')).toContainText('Queen & Spadina')
  const received = page.waitForResponse('**/japantown-hd.webp')
  release()
  await received
  await expect(page.locator('.skyline')).toHaveAttribute('data-city', 'Toronto')
  await expect(page.locator('.pillar')).toHaveCount(0)
  await page.getByRole('button', { name: 'Show City Center' }).click()
  await expect(page.locator('.street-sign')).toHaveCount(0)
})

test('a failed destination leaves the last skyline usable', async ({ page }) => {
  await page.route('**/japantown-hd.webp', (r) => r.abort())
  await open(page)
  await page.getByRole('button', { name: 'Show Japantown' }).click()
  await expect(page.locator('.journey output')).toContainText('retry')
  await expect(page.locator('.skyline')).toHaveAttribute('data-city', 'City Center')
  await expect(page.locator('#hero .plain')).toBeInViewport()
})

test('the route stays put as a cut reverses and settles with motion off', async ({ page }) => {
  await open(page)
  const positions = () => page.locator('.journey button').evaluateAll((buttons) =>
    buttons.map((button) => Math.round(button.getBoundingClientRect().left)))
  const stops = await positions()
  await page.getByRole('button', { name: 'Show Toronto' }).click()
  await expect(page.locator('.pillar')).toBeAttached()
  expect(await positions()).toEqual(stops)
  await page.getByRole('button', { name: 'Show City Center' }).click()
  await expect(page.locator('.map-key')).toContainText('Night City Express')
  await page.getByRole('button', { name: 'Motion', exact: true }).click()
  await expect(page.locator('.skyline')).toHaveAttribute('data-city', 'City Center')
  await expect(page.locator('.pillar')).toHaveCount(0)
  expect(await positions()).toEqual(stops)
})

test('a Toronto transfer keeps the street sign clear of navigation', async ({ page }) => {
  await page.setViewportSize(PHONE)
  await open(page)
  await page.getByRole('button', { name: 'Show Toronto' }).click()
  await expect(page.locator('.map-key')).toContainText('Via Toronto')
  await page.getByRole('button', { name: /^Sikh Sparks/ }).click()
  await page.locator('#sikh-sparks').getByRole('link', { name: /Plated/ }).click()
  await expect(page.locator('#plated')).toBeFocused()
  await expect.poll(() => page.evaluate(() =>
    document.querySelector('.street-sign')!.getBoundingClientRect().top >=
    document.querySelector('header')!.getBoundingClientRect().bottom)).toBe(true)
})

test('reducing motion interrupts the workshop and leaves manual controls', async ({ page }) => {
  await open(page, '/#leadership')
  await page.getByRole('button', { name: 'Replay workshop' }).click()
  await page.getByRole('button', { name: 'Motion', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Pause' })).toHaveCount(0)
  await page.getByRole('button', { name: 'Lab', exact: true }).click()
  await expect(page.getByText(/Laptops out/)).toBeVisible()
  await page.reload()
  await expect(page.getByRole('button', { name: 'Motion', exact: true })).toHaveAttribute('aria-pressed', 'false')
})

test('Nest differentiates slow, failed, repeated and empty runs', async ({ page }) => {
  await open(page, '/#nest')
  const sim = page.locator('#nest-panel')
  const status = sim.getByRole('status')
  await sim.getByText('Run example').click()
  await expect(status).toContainText('PROCESSING')
  await sim.getByText('Fail one source').click()
  await expect(status).toContainText('25 saved listings')
  await sim.getByText('Poll again').click()
  await expect(status).toContainText('same 20')
  await sim.getByText('Reset example').click()
  await sim.getByText('Fail both').click()
  await expect(status).toContainText('no usable listings')
  await sim.getByRole('button', { name: 'Retry' }).click()
  await sim.getByText('Finish site B').click()
  await expect(status).toContainText('40 saved')
})

test('Plated exposes both cache layers and reopens the story from contact', async ({ page }) => {
  await open(page, '/#plated')
  const sim = page.locator('#plated-panel')
  await expect(sim.getByRole('status')).toContainText('External calls: 0')
  await sim.getByText('Fresh stored price').click()
  await expect(sim.getByRole('status')).toContainText('External calls: 0')
  await sim.getByText('Expired price').click()
  await expect(sim.getByRole('status')).toContainText('External calls: 1')
  await sim.getByText('Refresh fails').click()
  await expect(sim.getByRole('status')).toContainText('no available price')
  await page.getByRole('button', { name: /Revisit Plated/ }).click()
  await expect(page.getByRole('dialog')).toContainText('Plated')
})

test('the terminal answers, and clears', async ({ page }) => {
  await open(page, '/#contact')
  const input = page.getByLabel('Type a command')
  const log = page.getByRole('log')
  await input.fill('sudo hire bilal')
  await input.press('Enter')
  await expect(log).toContainText('Permission granted')
  await input.fill('nonsense')
  await input.press('Enter')
  await expect(log).toContainText('command not found')
  await input.press('ArrowUp')
  await expect(input).toHaveValue('nonsense')
  await input.fill('clear')
  await input.press('Enter')
  await expect(log.locator('p')).toHaveCount(0)
  await page.getByRole('button', { name: 'cat', exact: true }).click()
  await expect(log).toContainText('I just pay rent')
  await expect(page.locator('.holo img')).toHaveAttribute('src', /off-cat/)
  await page.getByRole('button', { name: 'Restore Bilal’s portrait' }).click()
  await expect(page.locator('.holo img')).toHaveAttribute('src', /avatar/)
  await input.fill('projects')
  await input.press('Enter')
  await expect(page.locator('#nest')).toBeInViewport()
  await expect(page).toHaveURL(/#projects$/)
  await page.keyboard.press('Tab')
  await expect(page.locator('#nest')).toBeFocused()
})

test('off the clock shows every tile, photos included', async ({ page }) => {
  await open(page, '/#offgrid')
  const tiles = page.locator('#offgrid li')
  await expect(tiles).toHaveCount(6)
  for (const img of await tiles.locator('img').all()) {
    await img.scrollIntoViewIfNeeded()
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0)
  }
})

test('short touch screens show contact actions first and reveal the landlord on demand', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, hasTouch: true, isMobile: true, viewport: { width: 375, height: 620 } })
  await open(page, '/#contact')
  await expect(page.getByRole('link', { name: 'Download PDF' })).toBeInViewport({ ratio: 1 })
  await page.getByRole('button', { name: 'cat', exact: true }).tap()
  await expect(page.locator('.holo')).toBeInViewport({ ratio: 0.99 })
  await expect(page.getByRole('log')).toBeInViewport()
  await page.getByRole('button', { name: /Restore Bilal/ }).tap()
  const input = page.getByLabel('Type a command')
  await input.fill('501')
  await input.press('Enter')
  await page.getByRole('log').getByRole('link', { name: 'Night City' }).tap()
  await expect(page.locator('#hero .plain')).toBeInViewport()
  await page.close()
})

test('email copies, and stays readable when the clipboard is blocked', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('blocked')) } })
  })
  await open(page, '/#contact')
  await page.getByRole('button', { name: 'Copy' }).click()
  await expect(page.getByRole('link', { name: 'bilalu4540@gmail.com' })).toBeVisible()
})

for (const width of [320, 390, 768, 960, 961, 1024, 1280, 1440, 1920]) {
  test(`nothing overflows or errors at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const errors = await open(page)
    const out = await page.evaluate(() =>
      [...document.querySelectorAll('.nc h1, .nc h2, .nc h3, .nc p, .nc a, .nc button, .nc li')]
        .filter((el) => !el.closest('.sr-only, [hidden]') && el.getClientRects().length)
        .filter((el) => {
          const r = el.getBoundingClientRect()
          return r.left < -1 || r.right > innerWidth + 1
        })
        .map((el) => `${el.className} ${el.textContent?.slice(0, 30)}`),
    )
    expect(out).toEqual([])
    const pins = await page.locator('.map .pin').evaluateAll((buttons) => buttons.map((button) => {
      const { top, right, bottom, left } = button.getBoundingClientRect()
      return { top, right, bottom, left }
    }))
    for (const [i, pin] of pins.entries()) {
      expect(pin.left).toBeGreaterThan(5)
      expect(pin.right).toBeLessThan(width - 5)
      for (const other of pins.slice(i + 1)) {
        expect(other.left >= pin.right || other.right <= pin.left || other.top >= pin.bottom || other.bottom <= pin.top).toBe(true)
      }
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    expect(errors).toEqual([])
  })
}

for (const route of ['/lab', '/braindance', '/metro', '/breach']) {
  test(`${route} still renders`, async ({ page }) => {
    await open(page, route)
    await expect(page.locator('#root > *').first()).toBeVisible()
  })
}
