import { useEffect, useRef, useState } from 'react'
import { rng } from '../utils/rng'
import { TramFront } from 'lucide-react'
import DistrictLandmarks from './DistrictLandmarks'

type Point = [number, number]

const W = 780
const H = 720

/** The bay to the west. The small parcel out in it is an island. */
const BAY = 'M-20-20H92L128 48 84 158 146 222 176 302 158 398 192 476 150 552 118 640 96 740H-20Z'

/** [outline, street angle, block width, block height]. The first four are the districts with stops. */
const PARCELS: [string, number, number, number][] = [
  ['M177 284L252 243 344 250 398 234 498 288 516 360 416 439 315 410 298 424 216 396 243 352 195 327 211 303Z', -27, 66, 42],
  ['M85 175L180 51 228 65 312 10 465 20 527 71 569 168 494 247 390 205 330 226 242 218 200 240 162 211 175 196 138 163 111 194Z', 32, 34, 23],
  ['M204 411L300 442 318 430 416 458 526 375 581 480 513 557 447 534 403 593 298 539 274 561 204 531 223 498 178 477Z', 21, 48, 32],
  ['M510 273L590 180 586 99 776 87 814 377 722 481 603 477 536 348Z', -18, 56, 28],
  ['M168 502L201 509 185 542 274 579 301 558 388 605 332 686 260 738 122 679Z', 31, 48, 32],
  ['M422 607L459 552 515 573 594 488 727 507 790 656 522 744 350 702Z', -34, 42, 36],
  ['M0 347L35 312 109 336 146 401 87 452 2 430Z', 23, 36, 26],
]

const ROADS = [
  'M131 698L202 550Q230 501 285 464L440 353Q488 314 438 266L254 110 230 9',
  'M82 162L252 267Q294 289 266 349L210 461Q190 505 247 523L378 569Q413 580 460 525L681 284 790 250',
  'M22 321L273 402Q332 416 367 394L544 260Q606 210 676 207L772 224',
  'M157 49L390 186Q465 221 525 343L614 545 762 661',
  'M287 454L390 500Q427 517 466 473L543 401 657 361 785 375',
  'M246 751L336 607 447 430Q475 395 480 341L506 150Q525 111 576 119L777 156',
  'M19 430L113 324 163 227Q187 151 283 161L435 178 504 190 762 80',
]

const JUNCTIONS = [
  [354, 337, 49],
  [354, 337, 63],
  [501, 192, 23],
  [589, 433, 15],
  [287, 460, 16],
  [253, 275, 18],
]

/** Oldest job to next job, so the train always travels through time. */
const BUILT: Point[] = [
  [363, 499], [363, 478], [244, 359], [244, 304], [205, 265], [205, 158], [250, 113],
  [274, 113], [313, 113], [388, 188], [388, 240], [353, 275], [353, 341],
]
const PLANNED: Point[] = [[353, 341], [439, 341], [548, 232], [567, 232]]
const LINE = [...BUILT, ...PLANNED.slice(1)]

const PINS: Record<string, { parcel: number; at: Point; index: number }> = {
  'liza-bilal': { parcel: 2, at: [363, 499], index: 0 },
  'sikh-sparks': { parcel: 1, at: [274, 113], index: 7 },
  ops: { parcel: 0, at: [353, 341], index: BUILT.length - 1 },
  infotech: { parcel: 3, at: [567, 232], index: LINE.length - 1 },
}

const DISTANCE = LINE.reduce<number[]>((acc, p, i) => {
  const prev = LINE[i - 1]
  acc.push(prev ? acc[i - 1] + Math.hypot(p[0] - prev[0], p[1] - prev[1]) : 0)
  return acc
}, [])

const poly = (points: Point[]) => points.map((p) => p.join(',')).join(' ')

function locate(distance: number) {
  const i = Math.max(1, DISTANCE.findIndex((d) => d >= distance))
  const [a, b] = [LINE[i - 1], LINE[i]]
  const t = (distance - DISTANCE[i - 1]) / (DISTANCE[i] - DISTANCE[i - 1])
  const angle = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI
  return `translate(${a[0] + (b[0] - a[0]) * t} ${a[1] + (b[1] - a[1]) * t}) rotate(${angle})`
}

function drawCity(canvas: HTMLCanvasElement, hot: number) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const random = rng(39)
  const line = (path: Path2D, color: string, width: number) => {
    ctx.lineWidth = width
    ctx.strokeStyle = color
    ctx.stroke(path)
  }
  ctx.setTransform(2, 0, 0, 2, 0, 0)
  ctx.clearRect(0, 0, W, H)

  const grid = new Path2D()
  for (let x = 0; x < W; x += 28) {
    grid.moveTo(x, 0)
    grid.lineTo(x, H)
    grid.moveTo(0, x)
    grid.lineTo(W, x)
  }
  line(grid, '#2e7a9730', 0.7)

  const bay = new Path2D(BAY)
  ctx.fillStyle = '#040a12'
  ctx.fill(bay)
  line(bay, '#3087a4', 1.6)
  ctx.save()
  ctx.clip(bay)
  const swell = new Path2D()
  for (let y = 14; y < H; y += 17) {
    const x = random() * 120
    swell.moveTo(x, y)
    swell.lineTo(x + 18 + random() * 34, y)
  }
  line(swell, '#2b6f8a66', 1.2)
  ctx.restore()

  PARCELS.forEach(([outline, angle, w, h], i) => {
    const lit = i === hot
    const shape = new Path2D(outline)
    ctx.save()
    ctx.clip(shape)
    ctx.fillStyle = lit ? '#10285b' : '#0c1e2b'
    ctx.fill(shape)
    ctx.translate(380, 370)
    ctx.rotate((angle * Math.PI) / 180)
    for (let y = -570; y < 600; y += h) {
      for (let x = -565; x < 600; x += w) {
        ctx.globalAlpha = 0.38 + random() * 0.58
        ctx.fillStyle = lit ? '#1757b7' : '#164058'
        ctx.fillRect(x + 3, y + 3, w - 5, h - 5)
        ctx.strokeStyle = lit ? '#4aafff' : '#3481a0'
        ctx.lineWidth = 0.7
        ctx.strokeRect(x + 3, y + 3, w - 5, h - 5)
        ctx.fillStyle = lit ? '#76b8ff' : '#50b0c6'
        for (let j = 0; j < 3; j++) ctx.fillRect(x + 5 + (j * w) / 3.7, y + 6, 3 + random() * (w / 6), 2 + random() * (h / 2.7))
      }
    }
    ctx.restore()
    line(shape, lit ? '#68deff' : '#3087a4', 1.4)
  })

  for (const d of ROADS) {
    const road = new Path2D(d)
    line(road, '#081623', 8)
    line(road, '#409abb', 4)
    line(road, '#122d3e', 2)
  }
  for (const [x, y, r] of JUNCTIONS) {
    const ring = new Path2D()
    ring.arc(x, y, r, 0, Math.PI * 2)
    line(ring, '#0a1626', 9)
    line(ring, '#67bbca', 3)
    line(ring, '#132839', 1)
  }
}

interface Props {
  still: boolean
  active: string
  stops: { id: string; district: string; org: string }[]
  onSelect: (id: string) => void
}

/** Fictional Night City districts used as a second way into the role list. */
export default function DistrictMap({ active, stops, onSelect, still }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const car = useRef<SVGGElement>(null)
  const travelled = useRef(DISTANCE[PINS.ops.index])
  const [near, setNear] = useState(false)

  // The city is slow to draw on a phone, so it waits until someone is heading for it.
  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '100px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (near && canvas.current) drawCity(canvas.current, PINS[active].parcel)
  }, [near, active])

  useEffect(() => {
    const from = travelled.current
    const to = DISTANCE[PINS[active].index]
    const place = (d: number) => {
      travelled.current = d
      car.current?.setAttribute('transform', locate(d))
    }
    if (from === to || still || !near) {
      place(to)
      return
    }
    const length = Math.min(800, 480 + Math.round(Math.abs(to - from) / 100) * 40)
    const start = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const t = Math.min(1, (now - start) / length)
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
      place(from + (to - from) * eased)
      if (t < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [active, still, near])

  return (
    <div id="districts" className="map" role="group" aria-label="Experience by district" tabIndex={-1}>
      <canvas ref={canvas} width={W * 2} height={H * 2} aria-hidden />
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden>
        {near && <DistrictLandmarks key={active} parcel={PINS[active].parcel} still={still} />}
        <polyline points={poly(BUILT)} className="map__bed" />
        <polyline points={poly(BUILT)} className="map__line" />
        <polyline points={poly(PLANNED)} className="map__planned" />
        <g ref={car} className="map__car">
          <rect x="-15" y="-6" width="30" height="12" rx="4" />
          <path d="M-10 -2.5h5v5h-5zM-2.5 -2.5h5v5h-5zM5 -2.5h5v5h-5z" />
        </g>
      </svg>
      {stops.map((s) => (
        <button
          key={s.id}
          type="button"
          className="pin"
          data-planned={s.id === 'infotech' || undefined}
          aria-label={`${s.district}: ${s.org}`}
          aria-pressed={active === s.id}
          style={{ left: `${(PINS[s.id].at[0] / W) * 100}%`, top: `${(PINS[s.id].at[1] / H) * 100}%` }}
          onClick={() => onSelect(s.id)}
        >
          <i>{active === s.id && <TramFront size={22} strokeWidth={2.2} aria-hidden />}</i>
          <span>{s.district}</span>
          <small>{s.org.replace(' Enterprise Inc.', '')}</small>
        </button>
      ))}
    </div>
  )
}
