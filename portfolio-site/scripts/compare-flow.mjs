// From portfolio-site run node scripts/compare-flow.mjs 1 "C:\path\take.mp4" [label].
// Requires ffprobe, Playwright Chromium, and the extracted handoff in ~/Downloads/501-Local
// (override with FLOW_KIT). A control is the shipped window.mp4, never a generated take.
import { chromium } from '@playwright/test'
import { execFileSync } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { homedir } from 'node:os'
import { basename, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'

const [number, input, label] = process.argv.slice(2)
const shot = Number(number)
assert([1, 2, 3, 4].includes(shot) && input, 'Expected shot 1–4 and path to video')
const title = ['City Center', 'Japantown', 'Driving', 'Aerial'][shot - 1]
const kit = process.env.FLOW_KIT || join(homedir(), 'Downloads', '501-Local')
const tester = join(kit, 'Flow', 'Screen-tests.html')
const reference = resolve('public/assets/express/window.mp4')
const candidate = resolve(input)
const digest = async file => createHash('sha256').update(await readFile(file)).digest('hex')
const control = await digest(reference) === await digest(candidate)
const id = String(shot).padStart(2, '0') + '-' + (control ? 'control' : (label || basename(input)).replace(/[^\w.-]+/g, '-'))
const out = join(kit, 'Review', 'Plates', id)
await mkdir(out, { recursive: true })
const save = (name, data) => writeFile(join(out, name), data)
const heading = title + (control ? '   /   V1 CONTROL' : '   /   ' + id)
const views = { desktop: {width: 1440, height: 900}, phone: {width: 390, height: 844} }
const rows = ['transfer-000', 'transfer-312', 'transfer-625', 'first', '1.5', '3.0', '4.0', '5.5', '6.7', '7.6', 'last']
const videos = { v1: reference, take: candidate }
const clips = {}
for (const [key, file] of Object.entries(videos)) {
  const data = JSON.parse(execFileSync('ffprobe', [
    '-v', 'error', '-select_streams', 'v:0', '-show_entries',
    'frame=best_effort_timestamp_time:stream=width,height,duration', '-of', 'json', file,
  ]))
  const pts = data.frames.map(f => Number(f.best_effort_timestamp_time))
  assert(pts.length > 1 && pts.every(Number.isFinite), 'Missing frame timestamps')
  clips[key] = { name: basename(file), sha256: await digest(file), ...data.streams[0], pts }
}

async function capture(browser, view, key) {
  const page = await browser.newPage({ viewport: views[view] })
  // Preserve the tester's native iframe composition, removing only the outer preview scaling.
  await page.route(/^https?:/, route => route.abort())
  await page.goto(pathToFileURL(tester).href)
  await page.locator('#takes button').nth(shot - 1).click()
  if (view === 'phone') await page.locator('#phone').click()
  if (key === 'take') await page.locator('#upload').setInputFiles(candidate)
  else await page.locator('#base').click()
  await page.waitForFunction(() => ambient.readyState >= 2 || ambient.error)
  await page.addStyleTag({content: '#stage, #stage.phone { position:fixed; inset:0; z-index:99; width:100vw; height:100vh; min-height:0 }'})
  const clip = clips[key]
  const state = await page.evaluate(async () => {
    if (ambient.error) throw new Error(ambient.error.message)
    await frame.contentDocument.fonts.ready
    size()
    return { width: frame.clientWidth, height: frame.clientHeight, loop: ambient.loop,
      duration: ambient.duration, source: document.querySelector('#status').textContent, custom }
  })
  assert.equal(state.custom, key === 'take')
  assert.equal(state.loop, key === 'v1' || shot <= 2)
  assert.equal(state.width, views[view].width)
  assert.equal(state.height, views[view].height)
  const snap = async name => {
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    await page.screenshot({path: join(out, [view, key, name].join('-') + '.jpg'), quality: 95})
  }

  // Run the actual Signature film. Pause its own WAAPI/CSS animations at the end of the
  // ride so screenshots have matching transfer times regardless of screenshot latency.
  await page.evaluate(() => {
    document.querySelector('#intro').click()
    opening.addEventListener('ended', () => {
      clearTimeout(timer)
      window.transfers = frame.contentDocument.getAnimations().filter(a =>
        a === animation || ['plaza-time', 'plaza-open', 'leave-tunnel', 'arrive'].includes(a.animationName) ||
        a.transitionProperty === 'opacity')
      window.transfers.forEach(a => a.pause())
    }, {once: true})
  })
  await page.waitForFunction(() => window.transfers?.includes(animation), null, {timeout: 15000})
  state.ride = await page.evaluate(() => opening.duration)
  state.transferMs = await page.evaluate(() => animation.effect.getTiming().duration)
  assert.equal(state.transferMs, 625)
  assert.equal(state.ride + state.transferMs / 1000, 3.25)
  for (const name of rows.slice(0, 3)) {
    await page.evaluate(ms => window.transfers.forEach(a => {
      a.currentTime = ms + (a.animationName === 'plaza-time' ? opening.duration * 1000 : 0)
    }), Number(name.slice(-3)))
    await snap(name)
  }
  await page.evaluate(() => endStart())

  // Exercise Check cut at real speed, and verify actual wrap vs stop instead of inferring it.
  await page.evaluate(() => document.querySelector('#join').click())
  await page.waitForFunction(() => ambient.loop ? (!ambient.paused && ambient.currentTime < 0.8) : ambient.ended,
    null, {timeout: 12000})
  state.cut = await page.evaluate(() => { ambient.pause(); return ambient.ended ? 'ended' : 'wrapped' })

  // Use the middle of each presentation interval to avoid rounding onto a preceding frame.
  const times = clip.pts.map((start, i) => (start + (clip.pts[i+1] ?? state.duration)) / 2)
  for (const name of rows.slice(3)) {
    const index = name === 'last' ? times.length - 1 : name === 'first' ? 0 :
      Math.max(0, clip.pts.findLastIndex(t => t <= Number(name)))
    await page.evaluate(t => new Promise(resolve => {
      ambient.addEventListener('seeked', resolve, { once: true })
      ambient.currentTime = t
    }), times[index])
    await snap(name)
  }
  if (view === 'desktop') {
    // Sample every source frame in Chromium. Downsample without overlays for comparable
    // temporal luma metrics. The sheet above shows the actual site text, crop and gradient.
    const {frames, strip} = await page.evaluate(async ({pts, times, caption}) => {
      const canvas = document.createElement('canvas')
      canvas.width = 224
      canvas.height = 126
      const ctx = canvas.getContext('2d', {willReadFrequently:true})
      const grid = document.createElement('canvas')
      grid.width = 8 * 228 + 4
      grid.height = Math.ceil(times.length / 8) * 150 + 42
      const cells = grid.getContext('2d')
      cells.fillStyle = '#090914'
      cells.fillRect(0, 0, grid.width, grid.height)
      cells.fillStyle = '#f7ec21'
      cells.font = 'bold 21px Arial'
      cells.fillText(caption, 8, 28)
      cells.fillStyle = '#89e6ff'
      cells.font = '14px Consolas, monospace'
      const results = []
      const samples = new Map()
      const delta = (a, b) => a.reduce((sum, l, i) => sum + Math.abs(l - b[i]), 0) / a.length
      function sample(index) {
        ctx.drawImage(ambient, 0, 0, canvas.width, canvas.height)
        const x = 4 + (index % 8) * 228
        const y = 42 + Math.floor(index / 8) * 150
        cells.drawImage(canvas, x, y)
        cells.fillText('#' + index + '   ' + pts[index].toFixed(3) + ' s', x, y + 142)
        const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data
        const gray = new Uint8Array(pixels.length / 4)
        for (let i = 0; i < gray.length; i++) {
          gray[i] = Math.round(.2126*pixels[4*i] + .7152*pixels[4*i+1] + .0722*pixels[4*i+2])
        }
        samples.set(index, gray)
      }
      // Decode in order. A busy compositor can skip a paint, so seek any missed timestamps.
      ambient.loop = false
      ambient.currentTime = 0
      await new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('Playback stalled')), 30000)
        const onFrame = (_, meta) => {
          const i = pts.findIndex(t => Math.abs(t - meta.mediaTime) < .001)
          if (i >= 0) sample(i)
          callback = ambient.requestVideoFrameCallback(onFrame)
        }
        let callback = ambient.requestVideoFrameCallback(onFrame)
        ambient.addEventListener('ended', () => {
          clearTimeout(timer)
          ambient.cancelVideoFrameCallback(callback)
          resolve()
        }, {once:true})
        ambient.play().catch(reject)
      })
      for (const [i, t] of times.entries()) {
        if (!samples.has(i)) {
          await new Promise(resolve => {
            ambient.addEventListener('seeked', resolve, { once: true })
            ambient.currentTime = t
          })
          sample(i)
        }
        const gray = samples.get(i)
        results.push([gray.reduce((a,b) => a+b, 0)/gray.length,
          i ? delta(gray, samples.get(i-1)) : null, delta(gray, samples.get(0))])
      }
      return {frames:results, strip:grid.toDataURL('image/jpeg', .92).split(',')[1]}
    }, {pts: clip.pts, times, caption: heading + '   /   ' + (key === 'v1' ? 'V1 City Center' : 'Test clip')})
    await save(key + '-frames.jpg', Buffer.from(strip, 'base64'))
    const csv = frames.map((values,i) => [i,clip.pts[i],...values.map(n => n?.toFixed(5))].join(','))
    await save(key + '.csv', ['frame,pts_seconds,mean_luma,mean_abs_change,mean_abs_from_start', ...csv].join('\n') + '\n')
    const changes = frames.slice(1).map(row => row[1])
    state.metrics = { count: frames.length, endToStart: frames.at(-1)[2],
      medianStep: [...changes].sort((a,b) => a-b)[Math.floor(changes.length / 2)],
      biggestStep: Math.max(...changes), biggestStepAt: clip.pts[changes.indexOf(Math.max(...changes))+1] }
  }
  await page.close()
  console.log(view, key, state.cut, state.metrics || '')
  return [view + '-' + key, state]
}

async function sheet(browser, names, file) {
  const columns = ['desktop-v1', 'phone-v1', 'desktop-take', 'phone-take']
  const imageFiles = names.flatMap(name => columns.map(c => c + '-' + name + '.jpg'))
  const urls = await Promise.all(imageFiles.map(async name =>
    'data:image/jpeg;base64,' + (await readFile(join(out, name))).toString('base64')))
  const page = await browser.newPage()
  const jpeg = await page.evaluate(async ({names, urls, heading, control}) => {
    const canvas = document.createElement('canvas')
    canvas.width = 1428
    canvas.height = 100 + names.length * 357
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#090914'
    ctx.fillRect(0,0,canvas.width,canvas.height)
    ctx.fillStyle = '#f7ec21'
    ctx.font = 'bold 26px Arial'
    ctx.fillText('501   /   ' + heading, 20, 34)
    ctx.fillStyle = '#89e6ff'
    ctx.font = 'bold 19px Arial'
    ctx.fillText('V1   ·   City Center', 20, 69)
    ctx.fillText(control ? 'CONTROL   ·   identical V1 file' : 'CANDIDATE   ·   City Center tester layout', 724, 69)
    for (const [i, name] of names.entries()) {
      const y = 99 + 357*i
      ctx.fillStyle = '#ffffff'
      ctx.font = '16px Consolas, monospace'
      const text = name.startsWith('transfer') ? 'Title transfer  + ' + name.slice(-3) + ' ms' :
        ['first','last'].includes(name) ? name.toUpperCase() + ' FRAME' : name + ' s'
      ctx.fillText(text, 20, y + 13)
      for (let j=0; j<4; j++) {
        const image = new Image()
        image.src = urls[i*4+j]
        await image.decode()
        ctx.drawImage(image, [20,540,724,1244][j], y+23, j%2 ? 148 : 512, 320)
      }
    }
    return canvas.toDataURL('image/jpeg', .94).split(',')[1]
  }, {names, urls, heading, control})
  await save(file, Buffer.from(jpeg, 'base64'))
  await page.close()
}

const browser = await chromium.launch()
try {
  const results = await Promise.all(Object.keys(views).flatMap(view =>
    Object.keys(videos).map(key => capture(browser, view, key))))
  await sheet(browser, rows.slice(0,4), 'signature.jpg')
  await sheet(browser, shot <= 2 ? [...rows.slice(4), 'first'] : rows.slice(3), 'motion.jpg')
  await save('report.json', JSON.stringify({title, control, clips, tests: Object.fromEntries(results)}, null, 2))
  console.log(out)
} finally {
  await browser.close()
}
