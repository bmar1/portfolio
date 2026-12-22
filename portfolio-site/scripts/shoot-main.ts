/**
 * Section-by-section stills of the main site.
 * Usage (dev server on :5173): npx tsx scripts/shoot-main.ts <label>
 * Output: ../docs/immersive/shots/<label>/
 */
import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const BASE_URL = process.env.SHOOT_BASE_URL ?? 'http://localhost:5173'
const LABEL = process.argv[2] ?? 'main'
const OUT_DIR = resolve(import.meta.dirname, '..', '..', 'docs', 'immersive', 'shots', LABEL)

const SECTIONS = ['hero', 'experience', 'projects', 'leadership', 'offgrid', 'contact']

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
] as const

async function main() {
  mkdirSync(OUT_DIR, { recursive: true })
  const browser = await chromium.launch()

  for (const vp of VIEWPORTS) {
    const page = await browser.newPage({
      viewport: { width: vp.width, height: vp.height },
      reducedMotion: 'reduce',
    })
    await page.goto(BASE_URL, { waitUntil: 'networkidle' })

    for (const id of SECTIONS) {
      await page.evaluate((s) => document.getElementById(s)?.scrollIntoView({ behavior: 'instant' }), id)
      await page.waitForTimeout(800)
      const file = resolve(OUT_DIR, `${id}__${vp.name}.png`)
      await page.screenshot({ path: file })
      console.log(`  shot: ${file}`)
    }
    await page.close()
  }

  await browser.close()
}

main()
