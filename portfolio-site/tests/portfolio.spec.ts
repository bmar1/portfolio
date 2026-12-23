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

test('name, intro, and links are there without JavaScript', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false })
  await page.goto('http://127.0.0.1:5173/')
  await expect(page.getByRole('heading', { level: 1, name: 'Bilal Umar' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Email me' })).toBeVisible()
  await page.close()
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
  await page.getByRole('navigation').getByRole('link', { name: 'Projects' }).click()
  await expect(page.locator('#projects h2')).toBeInViewport()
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
  await expect(page.locator('#ops-story').getByRole('heading', { name: 'What stood out' })).toBeVisible()
  await expect(page.locator('#ops-story').getByText(/Azure DevOps extension/)).toBeVisible()
  await page.getByRole('button', { name: 'Westbrook: Infotech' }).click()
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
  await page.getByRole('button', { name: 'Collect' }).click()
  await expect(page.getByText(/RabbitMQ hands each site/)).toBeVisible()
  await page.locator('#plated').click()
  const story = page.getByRole('button', { name: 'The full story' })
  await story.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('dialog')).toContainText('Drop the Nginx reverse proxy')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(story).toBeFocused()
})

test('scrolling plays the workshop and stops on the group photo', async ({ page }) => {
  await open(page, '/#leadership')
  const stops = page.getByRole('group', { name: 'Moments from the workshop' })
  await expect(stops.getByRole('button', { name: 'Start' })).toHaveAttribute('aria-pressed', 'true')
  for (const name of ['Lab', 'Welcome', 'Everyone']) {
    await stops.getByRole('button', { name }).click()
    await expect(stops.getByRole('button', { name })).toHaveAttribute('aria-pressed', 'true')
  }
  await page.waitForTimeout(700)
  await page.getByRole('button', { name: 'The Kahoot' }).click()
  await expect(page.getByRole('dialog')).toContainText('AWS trivia')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('GDG shows its numbers', async ({ page }) => {
  await open(page)
  await expect(page.locator('.before li')).toHaveText(['120+ students', '3+ events'])
})

test('tabbing to a link in the group photo brings it into view', async ({ page }) => {
  await open(page, '/#leadership')
  await page.locator('#leadership').getByRole('link', { name: 'Meetup' }).focus()
  await expect(page.getByRole('button', { name: 'Everyone' })).toHaveAttribute('aria-pressed', 'true')
})

test('the hero states the engineering line, and contact still shows availability', async ({ page }) => {
  await open(page)
  await expect(page.locator('#hero')).toContainText('I own the backend work that has to hold up.')
  await expect(page.locator('#hero')).not.toContainText('Available Summer 2027')
  await expect(page.locator('#contact')).toContainText('Available Summer 2027')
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
  await input.fill('projects')
  await input.press('Enter')
  await expect(page.locator('#projects h2')).toBeInViewport()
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

test('email copies, and stays readable when the clipboard is blocked', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('blocked')) } })
  })
  await open(page, '/#contact')
  await page.getByRole('button', { name: 'Copy' }).click()
  await expect(page.getByRole('link', { name: 'bilalu4540@gmail.com' })).toBeVisible()
})

for (const width of [320, 390, 768, 1024, 1280, 1440, 1920]) {
  test(`nothing overflows or errors at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const errors = await open(page)
    const out = await page.evaluate(() =>
      [...document.querySelectorAll('.nc h1, .nc h2, .nc h3, .nc p, .nc a, .nc button, .nc li')]
        .filter((el) => !el.closest('.sr-only, [hidden], .map') && el.getClientRects().length)
        .filter((el) => {
          const r = el.getBoundingClientRect()
          return r.left < -1 || r.right > innerWidth + 1
        })
        .map((el) => `${el.className} ${el.textContent?.slice(0, 30)}`),
    )
    expect(out).toEqual([])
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
