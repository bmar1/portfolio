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

test('high-density screens use the 4K city finish and a matching phone crop', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, deviceScaleFactor: 2, viewport: PHONE })
  await open(page)
  const skyline = page.locator('.skyline img')
  const dimensions = () => skyline.evaluate(async (img: HTMLImageElement) => {
    await img.decode()
    return [img.naturalWidth, img.naturalHeight]
  })
  await expect.poll(dimensions).toEqual([1760, 1440])
  await page.setViewportSize({ width: 1440, height: 900 })
  await expect.poll(dimensions).toEqual([3840, 2160])
  await page.close()
})

test('phone navigation remains reachable with enlarged browser text', async ({ page }) => {
  await page.setViewportSize(PHONE)
  const client = await page.context().newCDPSession(page)
  await client.send('Page.setFontSizes', { fontSizes: { standard: 24 } })
  await open(page)
  await expect(page.locator('html')).toHaveCSS('font-size', '24px')
  for (const button of await page.locator('.intro-replay, .hero-x__actions a, .site-nav button:visible').all()) {
    const rect = (await button.boundingBox())!
    expect(rect.x).toBeGreaterThanOrEqual(0)
    expect(rect.x + rect.width).toBeLessThanOrEqual(PHONE.width)
  }
  await expect(page.locator('.hero-x__role')).toHaveText('Software engineer in Toronto.')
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

test('keyboard selection shows one outcome and one visit link for the active project', async ({ page }) => {
  await open(page, '/#projects')
  const projects = page.locator('#projects')
  const nest = projects.getByRole('button', { name: /^Nest,/ })
  const plated = projects.getByRole('button', { name: /^Plated,/ })
  const visit = projects.getByRole('link')
  const outcome = projects.locator('.volume:visible')

  await expect(nest).toHaveAttribute('aria-pressed', 'true')
  await expect(visit).toHaveCount(1)
  await expect(visit).toHaveAccessibleName(/Visit Nest/i)
  await expect(visit).toHaveAttribute('href', 'https://nest-one-eta.vercel.app/')
  await expect(outcome).toHaveText([/140\+.*listings/i])
  await page.locator('#nest-panel').getByText('How it works').click()
  await expect(page.getByText(/RabbitMQ sends/)).toBeVisible()

  await plated.press('Enter')
  await expect(page).toHaveURL(/#plated$/)
  await expect(plated).toHaveAttribute('aria-pressed', 'true')
  await expect(nest).toHaveAttribute('aria-pressed', 'false')
  await expect(visit).toHaveCount(1)
  await expect(visit).toHaveAccessibleName(/Visit Plated/i)
  await expect(visit).toHaveAttribute('href', 'https://plated-app.online/')
  await expect(outcome).toHaveText([/100\+.*meal planners/i])
  await expect(projects.getByRole('button', { name: 'The full story', includeHidden: true })).toHaveCount(0)
  await expect(projects.locator('a[href*="github.com"]')).toHaveCount(0)

  await nest.press('Space')
  await expect(page).toHaveURL(/#nest$/)
  await expect(nest).toHaveAttribute('aria-pressed', 'true')
  await expect(visit).toHaveAccessibleName(/Visit Nest/i)
})

for (const viewport of [{ width: 1366, height: 768 }, PHONE]) {
  test('project links and demo controls fit at ' + viewport.width + 'px', async ({ page }) => {
    await page.setViewportSize(viewport)
    await open(page, '/#projects')
    for (const id of ['nest', 'plated']) {
      if (id === 'plated') await page.locator('#plated').click()
      const panel = page.locator('#' + id + '-panel')
      await expect(panel.getByRole('link')).toBeInViewport({ ratio: 1 })
      await expect(panel.locator('.choices')).toBeInViewport({ ratio: 1 })
    }
  })
}

test('Back, Forward and reload restore the selected billboard and keyboard focus', async ({ page }) => {
  await open(page, '/#projects')
  await page.locator('#plated').click()
  await expect(page).toHaveURL(/#plated$/)
  await expect(page.locator('#plated')).toHaveAttribute('aria-pressed', 'true')
  await page.goBack()
  await expect(page).toHaveURL(/#projects$/)
  await expect(page.locator('#nest')).toHaveAttribute('aria-pressed', 'true')
  await page.goForward()
  await expect(page).toHaveURL(/#plated$/)
  await expect(page.locator('#plated')).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('#plated')).toBeFocused()
  await page.reload()
  await expect(page.locator('#plated')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Visit Plated' })).toBeFocused()
})

test('the workshop holds Room until Welcome loads and pauses offscreen', async ({ page }) => {
  await page.setViewportSize(PHONE)
  let resume!: () => void
  const delay = new Promise<void>((resolve) => { resume = resolve })
  await page.route('**/crew-welcome.webp', async (route) => {
    await delay
    await route.continue()
  })
  await page.goto('/#leadership', { waitUntil: 'domcontentloaded' })
  const stage = page.locator('.workshop__stage')
  await stage.scrollIntoViewIfNeeded()
  await expect(stage).toHaveAttribute('data-shot', 'Room')
  await expect(page.locator('.watch')).toHaveText('Pause')
  await expect(stage).toHaveAttribute('aria-busy', 'true', { timeout: 8000 })
  await expect(stage.getByRole('img', { name: /Students watching/ })).toBeVisible()
  await expect(stage).toContainText('Doors open')
  resume()
  await expect(stage).toHaveAttribute('data-shot', 'Welcome')
  await expect(stage).toHaveAttribute('aria-busy', 'false')
  await stage.evaluate((el) => window.scrollBy(0, el.getBoundingClientRect().bottom + 1))
  await expect(page.getByRole('button', { name: 'Resume', exact: true })).toBeVisible()
  await expect(stage.getByRole('img', { name: /welcoming the room/ })).toBeVisible()
})

test('the billboard starts at Room automatically and keeps the finale across perspectives', async ({ page }) => {
  await open(page, '/#community')
  const stops = page.getByRole('group', { name: 'Moments from the workshop' })
  const layer = page.getByRole('group', { name: 'Workshop perspective' })
  const organizer = layer.getByRole('button', { name: 'Organizer' })
  const stage = page.locator('.workshop__stage')
  await expect(stage).toBeInViewport()
  await expect(stops.getByRole('button', { name: 'Room' })).toHaveAttribute('aria-pressed', 'true')
  await expect(organizer).toHaveAttribute('aria-pressed', 'true')
  await expect(stage).toContainText('Doors open')
  await expect(page.locator('.watch')).toHaveText('Pause')
  await expect(stage).toHaveAttribute('data-shot', 'Welcome', { timeout: 7500 })
  await expect(stage.locator('.workshop__scan')).toHaveCount(1)
  await expect(stage.locator('.workshop__progress')).toHaveCount(1)
  await page.getByRole('button', { name: 'Pause' }).click()
  await stops.getByRole('button', { name: 'Lab' }).click()
  await expect(stage).toContainText('First deployment')
  await expect(page.locator('.workshop__caption')).toContainText('recorded walkthroughs')
  await stops.getByRole('button', { name: 'Lab' }).press('ArrowRight')
  await expect(stage).toHaveAttribute('data-shot', 'Kahoot')
  await stops.getByRole('button', { name: 'Everyone' }).click()
  await expect(stage.getByRole('img', { name: /together after AWS/ })).toBeVisible()
  await layer.getByRole('button', { name: 'In the room' }).click()
  await expect(page.locator('.workshop__caption')).toContainText('The people who made')
  await organizer.click()
  await expect(page.getByText(/93 had joined/)).toBeVisible()
  await expect(stops.getByRole('button', { name: 'Everyone' })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'Replay workshop' }).click()
  await expect(stage).toHaveAttribute('data-shot', 'Room')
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

test('the hero states the engineering line and availability', async ({ page }) => {
  await open(page)
  await expect(page.locator('#hero')).toContainText('Software engineer in Toronto.')
  await expect(page.locator('#hero')).toContainText('22 configuration screens')
  await expect(page.locator('.availability:visible')).toBeInViewport()
  await expect(page.locator('#hero')).toContainText('Available Summer 2027')
})

test('workshop playback frames the caption, pauses on layer change and stops behind the header', async ({ page }) => {
  await page.setViewportSize(PHONE)
  await open(page, '/#leadership')
  await expect(page.locator('.watch')).toHaveText('Pause')
  const stage = page.locator('.workshop__stage')
  await expect(stage.getByRole('img', { name: /Students watching/ })).toBeVisible()
  await expect(stage).toBeInViewport({ ratio: .45 })
  await expect(stage).toHaveAttribute('aria-busy', 'false')
  await expect(stage.locator('.workshop__scan canvas')).toBeVisible()
  const room = page.getByRole('button', { name: 'In the room', exact: true })
  await room.click()
  await expect(room).toHaveAttribute('aria-pressed', 'true')
  const resume = page.getByRole('button', { name: 'Resume', exact: true })
  await expect(resume).toBeVisible()
  await expect(stage.locator('.workshop__scan')).toHaveCount(0)
  await expect(page.locator('.workshop__caption')).toContainText('Our first in-person AWS workshop')
  await page.getByRole('button', { name: 'Organizer', exact: true }).click()
  await expect(stage).toContainText('60 registrations')
  await expect(page.locator('.workshop__scan canvas')).toBeVisible()
  await resume.click()
  await expect(page.locator('.workshop__caption')).toBeInViewport({ ratio: .99 })
  await expect(page.getByRole('button', { name: 'Pause' })).toBeVisible()
  await stage.evaluate((el) => window.scrollBy(0, el.getBoundingClientRect().bottom - 50))
  await expect(resume).toBeVisible()
  await page.getByRole('link', { name: 'Bilal Umar', exact: true }).click()
  await expect(page.locator('#hero')).toBeInViewport()
})

test('City Center is the only skyline, including with motion off', async ({ page }) => {
  const streets: string[] = []
  page.on('request', r => { if (/japantown|waterfront|spadina/i.test(r.url())) streets.push(r.url()) })
  await open(page, '/#hero')
  await expect(page.locator('.skyline')).toHaveAttribute('data-city', 'City Center')
  await expect(page.locator('.journey, .pillar, .wipe')).toHaveCount(0)
  await expect(page.getByRole('button', { name: /^Show (City Center|Toronto|Japantown)$/ })).toHaveCount(0)
  await page.getByRole('button', { name: 'Motion', exact: true }).click()
  await expect(page.locator('.window-view')).toHaveJSProperty('paused', true)
  await expect(page.locator('.skyline img')).toBeVisible()
  await expect(page.locator('.map-key')).toContainText('Night City Express')
  expect(streets).toEqual([])
})

test('high density phones preload the full wordmark once', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, viewport: PHONE, deviceScaleFactor: 3 })
  const marks: string[] = []
  page.on('request', r => { if (/wordmark.*webp$/.test(r.url())) marks.push(r.url()) })
  await open(page, '/#hero')
  await expect(page.locator('h1 img')).toHaveJSProperty('currentSrc', baseURL + '/assets/express/wordmark.webp')
  expect(marks).toEqual([baseURL + '/assets/express/wordmark.webp'])
  await page.close()
})

test('project sign stays clear of navigation on phones', async ({ page }) => {
  await page.setViewportSize(PHONE)
  await open(page, '/#experience')
  await page.getByRole('button', { name: /^Sikh Sparks/ }).click()
  await page.locator('#sikh-sparks').getByRole('link', { name: /Plated/ }).click()
  await expect(page.locator('#plated')).toBeFocused()
  await expect.poll(() => page.evaluate(() =>
    document.querySelector('#projects .stop-location')!.getBoundingClientRect().top >=
    document.querySelector('header')!.getBoundingClientRect().bottom)).toBe(true)
})

test('reducing motion interrupts the workshop and leaves manual controls', async ({ page }) => {
  await open(page, '/#leadership')
  await expect(page.locator('.watch')).toHaveText('Pause')
  await expect(page.locator('.workshop__stage')).toHaveAttribute('data-shot', 'Room')
  await page.getByRole('button', { name: 'Motion', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Pause' })).toHaveCount(0)
  await page.getByRole('button', { name: 'Lab', exact: true }).click()
  await expect(page.locator('.workshop__stage')).toContainText('First deployment')
  await page.getByRole('button', { name: 'In the room' }).click()
  await expect(page.getByText(/Laptops out/)).toBeVisible()
  await page.getByRole('button', { name: 'Group photo' }).click()
  await expect(page.locator('.workshop__stage')).toHaveAttribute('data-shot', 'Everyone')
  await page.reload()
  await expect(page.getByRole('button', { name: 'Motion', exact: true })).toHaveAttribute('aria-pressed', 'false')
  await expect(page.locator('.workshop__stage')).toHaveAttribute('data-shot', 'Room')
  await expect(page.locator('.workshop__progress')).toHaveCount(0)
  await page.getByRole('button', { name: 'Group photo' }).click()
  await expect(page.locator('.workshop__stage')).toHaveAttribute('data-shot', 'Everyone')
  await page.getByRole('button', { name: 'View workshop' }).click()
  await expect(page.locator('.workshop__stage')).toHaveAttribute('data-shot', 'Room')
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

test('Plated exposes both cache layers and explains the price lookup inline', async ({ page }) => {
  await open(page, '/#plated')
  const sim = page.locator('#plated-panel')
  await expect(sim.getByRole('status')).toContainText('External calls: 0')
  await sim.getByText('Fresh stored price').click()
  await expect(sim.getByRole('status')).toContainText('External calls: 0')
  await sim.getByText('Expired price').click()
  await expect(sim.getByRole('status')).toContainText('External calls: 1')
  await sim.getByText('Refresh fails').click()
  await expect(sim.getByRole('status')).toContainText('no available price')
  await sim.getByText('How it works').click()
  await expect(sim.getByText(/Plated checks local prices first/)).toBeVisible()
})

test('Copy uses the same address as the email link', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: {
      writeText: async (text: string) => { document.body.dataset.copied = text },
    } })
  })
  await open(page, '/#contact')
  const copy = page.getByRole('button', { name: 'Copy email address' })
  await copy.click()
  await expect(copy).toHaveText('Copied')
  await expect(page.locator('body')).toHaveAttribute('data-copied', 'bilalu4540@gmail.com')
})

test('Off the Clock pairs each personal photo with its story', async ({ page }) => {
  await open(page, '/#offgrid')
  const gallery = page.locator('#offgrid')
  await expect(gallery.locator('h3')).toHaveText('Meet my landlord.')
  expect((await gallery.locator('figure').boundingBox())!.x).toBeLessThan((await gallery.locator('.engineering').boundingBox())!.x)
  await page.setViewportSize(PHONE)
  expect((await gallery.locator('figure').boundingBox())!.y).toBeLessThan((await gallery.locator('.engineering').boundingBox())!.y)
  await expect(gallery.locator('.day-off')).toContainText(/family/i)
  const stories = [
    { name: 'Timmy', caption: /Timmy takes rent in catnip/ },
    { name: 'Gym', caption: /Recruiting/ },
    { name: 'KBBQ', caption: /pho/i },
    { name: 'Games', caption: /Expedition 33/ },
    { name: 'Lake', caption: /slow walker/i },
  ]
  const roll = gallery.getByRole('group', { name: 'Life outside engineering' })
  await expect(roll.getByRole('button')).toHaveText(stories.map(story => story.name))
  const photo = gallery.locator('figure img')
  for (const { name, caption } of stories) {
    const button = roll.getByRole('button', { name, exact: true })
    await button.click()
    await expect(gallery.locator('figcaption')).toContainText(caption)
    await expect(button).toHaveAttribute('aria-pressed', 'true')
    await expect(roll.getByRole('button', { pressed: true })).toHaveCount(1)
    await expect(photo).toHaveAttribute('src', `/assets/express/off-${name.toLowerCase()}.webp`)
    await expect(photo).toBeVisible()
    await expect(photo).toHaveAccessibleName(/\S/)
    await photo.evaluate((img: HTMLImageElement) => img.decode())
  }
})

test('the photo roll stays in view and loads the large photos on demand', async ({ page }) => {
  const requests: string[] = []
  page.on('request', req => {
    const match = req.url().match(/\/express\/off-(timmy|gym|kbbq|games|lake)\.webp$/)
    if (match) requests.push(match[1])
  })
  await page.setViewportSize({ width: 1366, height: 768 })
  await open(page, '/#offgrid')
  const roll = page.getByRole('group', { name: 'Life outside engineering' })
  await roll.locator('img').evaluateAll(images => Promise.all(images.map(img => (img as HTMLImageElement).decode())))
  await expect(roll).toBeInViewport({ ratio: 1 })
  await expect.poll(() => requests).toEqual(['timmy'])
  const top = (await roll.boundingBox())!.y
  await roll.getByRole('button', { name: 'Lake' }).press('Enter')
  await expect.poll(() => requests).toEqual(['timmy', 'lake'])
  expect((await roll.boundingBox())!.y).toBeCloseTo(top, 0)
})

test('all five photos are reachable on a short phone without scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 620 })
  await open(page, '/#offgrid')
  const roll = page.getByRole('group', { name: 'Life outside engineering' })
  await expect(roll).toBeInViewport({ ratio: 1 })
  await page.reload()
  await page.evaluate(() => document.fonts.ready)
  await expect(roll).toBeInViewport({ ratio: 1 })
})

test('the engineering reels load only on demand and close by keyboard', async ({ page }) => {
  await page.setViewportSize(PHONE)
  const films: string[] = []
  page.on('request', req => { if (/\/(intern-week|intern-rank|test-save)\.mp4$/.test(req.url())) films.push(req.url()) })
  await open(page, '/#offgrid')
  const area = page.locator('#offgrid')
  await expect(area.getByRole('link', { name: /bilalu.exe/ })).toHaveAttribute('href', 'https://www.instagram.com/bilalu.exe/')
  const buttons = area.locator('.engineering__films button')
  await expect(buttons).toHaveCount(3)
  expect(films).toHaveLength(0)
  for (const button of await buttons.all()) {
    await button.press('Enter')
    const movie = page.locator('dialog video')
    await expect(movie).toHaveJSProperty('muted', true)
    await expect.poll(() => movie.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0)
    await page.keyboard.press('Escape')
    await expect(page.locator('dialog')).toHaveCount(0)
    await expect(button).toBeFocused()
  }
  expect(new Set(films).size).toBe(3)
})

test('short touch screens show contact actions before the portrait', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, viewport: {width: 320, height: 620}, hasTouch: true })
  await open(page, '/#contact')
  for (const el of await page.locator('#contact .call__copy :is(button,a)').all()) {
    await expect(el).toBeInViewport()
  }
  expect((await page.locator('#call-address').boundingBox())!.y).toBeLessThan((await page.locator('.holo').boundingBox())!.y)
  await page.close()
})

test('email copies, and stays readable when the clipboard is blocked', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('blocked')) } })
  })
  await open(page, '/#contact')
  await page.getByRole('button', { name: 'Copy' }).click()
  await expect(page.getByRole('link', { name: 'bilalu4540@gmail.com' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Copy email address' })).toHaveText('Selected')
  expect(await page.evaluate(() => getSelection()?.toString())).toBe('bilalu4540@gmail.com')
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
