import { useEffect, useRef, type RefObject } from 'react'
import { rng } from '../utils/rng'

interface Props {
  stage: RefObject<HTMLDivElement | null>
  cue: string
  target: number[]
}

/** Sample the decoded frame once. Bright edges become dense cyan points;
 * the sparser margins trail away from the captured scene. */
export default function WorkshopScan({ stage, cue, target: [x, y] }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const photo = stage.current?.querySelector<HTMLImageElement>('picture:not([hidden]) img')
    const surface = ref.current
    const ctx = surface?.getContext('2d')
    if (!photo?.naturalWidth || !surface || !ctx) return

    const w = Math.min(360, Math.round(surface.clientWidth / 2))
    if (!w) return
    const h = Math.round(w * photo.naturalHeight / photo.naturalWidth)
    const sample = document.createElement('canvas')
    sample.width = w
    sample.height = h
    const read = sample.getContext('2d')
    if (!read) return
    read.drawImage(photo, 0, 0, w, h)
    const data = read.getImageData(0, 0, w, h).data
    surface.width = w * 4
    surface.height = h * 4
    const random = rng(501)
    ctx.fillStyle = '#8fffff'
    for (let y = 0; y < h - 1; y++) {
      for (let x = 0; x < w - 1; x++) {
        const i = (y * w + x) * 4 + 1
        const v = data[i]
        const edge = Math.abs(v - data[i + 4]) + Math.abs(v - data[i + w * 4])
        if (edge < 22 && random() < .55) continue
        ctx.globalAlpha = Math.min(1, (v * .48 + edge * 2.8) / 255)
        const smear = random() < .018 ? random() * 45 : 0
        ctx.fillRect(x * 4, y * 4 - smear, 2, 2 + smear)
      }
    }
  }, [stage])

  return (
    <div className="workshop__scan" data-left={x < 50 || undefined} aria-hidden>
      <canvas ref={ref} />
      <svg viewBox="0 0 200 98" fill="none" stroke="currentColor">
        <path d={`M${x < 50 ? 14 : 186} 15V20H${x * 2 + (x < 50 ? -12 : 12)}L${x * 2} ${y}`} />
        <circle cx={x * 2} cy={y} r="2.4" fill="#071824" />
      </svg>
      <span>{cue}</span>
    </div>
  )
}
