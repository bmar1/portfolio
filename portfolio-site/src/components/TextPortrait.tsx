import { useEffect, useRef } from 'react'
import { PROFILE } from '../content/profile'

const COLS = 58
const ROWS = 34
const CELL_W = 8
const CELL_H = 13.6
const TEXT = 'bilalumar'

/** The portrait typed out: each letter is as bright as the photo behind it. */
export default function TextPortrait({ cat }: { cat: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const src = cat ? '/assets/express/off-cat-portrait.webp' : PROFILE.photo

  useEffect(() => {
    const photo = new Image()
    photo.onload = () => {
      const ctx = ref.current?.getContext('2d')
      const small = document.createElement('canvas')
      small.width = COLS
      small.height = ROWS
      const read = small.getContext('2d')
      if (!ctx || !read) return
      read.drawImage(photo, 0, 0, COLS, ROWS)
      const { data } = read.getImageData(0, 0, COLS, ROWS)
      const light = Array.from({ length: COLS * ROWS }, (_, i) => data[i * 4] * 0.3 + data[i * 4 + 1] * 0.59 + data[i * 4 + 2] * 0.11)
      // The photo is mostly dark, so stretch it before turning it into letters.
      const sorted = [...light].sort((a, b) => a - b)
      const low = sorted[Math.floor(sorted.length * 0.08)]
      const high = sorted[Math.floor(sorted.length * 0.94)]
      ctx.clearRect(0, 0, COLS * CELL_W, ROWS * CELL_H)
      ctx.font = `700 ${CELL_H}px ui-monospace, monospace`
      ctx.textBaseline = 'top'
      for (let i = 0; i < COLS * ROWS; i++) {
        const level = Math.min(1, Math.max(0, (light[i] - low) / (high - low)))
        ctx.fillStyle = `rgba(165, 250, 255, ${0.04 + level * 0.96})`
        ctx.fillText(TEXT[i % TEXT.length], (i % COLS) * CELL_W, Math.floor(i / COLS) * CELL_H)
      }
    }
    photo.src = src
    return () => {
      photo.onload = null
    }
  }, [src])

  return (
    <>
      <img src={src} alt="" width={200} height={200} loading="lazy" />
      <canvas ref={ref} width={COLS * CELL_W} height={Math.round(ROWS * CELL_H)} />
    </>
  )
}
