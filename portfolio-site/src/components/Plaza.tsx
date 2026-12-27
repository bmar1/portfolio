import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ChevronsRight } from 'lucide-react'

const portraitQuery = '(max-aspect-ratio: 1/1)'
const transferMs = 625

interface Props {
  onExit: () => void
}

/** A silent foreground shot inside the hero. The page underneath stays live. */
export default function Plaza({ onExit }: Props) {
  const stage = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const skip = useRef<HTMLButtonElement>(null)
  const [tall] = useState(() => matchMedia(portraitQuery).matches)
  const [transfer, setTransfer] = useState(false)
  const [glass] = useState(() => new URLSearchParams(location.search).get('reveal') === 'glass')
  // Select once per arrival so a resize cannot restart the film.
  const [file] = useState(() => {
    if (!tall) return '/assets/express/ride'
    if (!glass && innerHeight * devicePixelRatio > 1920) return '/assets/express/ride-tall-4k'
    return '/assets/express/ride-tall'
  })

  useEffect(() => {
    const clip = video.current!
    const hero = stage.current!.parentElement!
    const exit = skip.current!
    const controller = new AbortController()
    const { signal } = controller
    const leave = () => {
      if (signal.aborted) return
      if (document.activeElement === exit) {
        hero.querySelector<HTMLElement>('.hero-x__actions a')?.focus({ preventScroll: true })
      }
      onExit()
    }

    // Never let media permission, a stalled download or a background tab hold the page.
    const slow = window.setTimeout(() => { if (!clip.currentTime) leave() }, 1200)
    const limit = window.setTimeout(leave, 1200 + (glass ? 2250 : 2625) + transferMs + 350)
    matchMedia(portraitQuery).addEventListener('change', leave, { signal })
    clip.addEventListener('playing', () => {
      clearTimeout(slow)
      if (stage.current) stage.current.dataset.playing = ''
    }, { once: true, signal })
    // Let the browser paint the first 4K frame and settle the page fonts
    // before starting the film clock. Some mobile browsers need play() to
    // begin buffering, so bound this preparation even without canplay.
    let started = false
    const play = () => {
      if (started || signal.aborted) return
      started = true
      clip.play().catch(leave)
    }
    const prepare = async () => {
      await document.fonts.ready
      if (!started && !signal.aborted) requestAnimationFrame(() => requestAnimationFrame(play))
    }
    const fallback = window.setTimeout(play, 200)
    if (clip.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) void prepare()
    else clip.addEventListener('canplay', prepare, { once: true, signal })
    window.addEventListener('hashchange', leave, { signal })
    window.addEventListener('pagehide', leave, { signal })
    window.addEventListener('scroll', () => { if (window.scrollY > 2) leave() }, { passive: true, signal })
    document.addEventListener('visibilitychange', leave, { signal })
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') leave() }, { signal })
    document.addEventListener('click', (event) => {
      if ((event.target as Element).closest('.site-nav a, .site-nav button, .skip')) leave()
    }, { capture: true, signal })
    document.addEventListener('focusin', (event) => {
      if (event.target !== exit && hero.contains(event.target as Node)) leave()
    }, { signal })
    return () => {
      controller.abort()
      clearTimeout(slow)
      clearTimeout(limit)
      clearTimeout(fallback)
      clip.pause()
    }
  }, [onExit, glass])

  // Match the artwork on the last frame to the live heading. Measure the
  // uncropped picture, including the sides lost to object-fit: cover.
  useLayoutEffect(() => {
    if (!transfer) return
    const clip = video.current!
    const frame = clip.getBoundingClientRect()
    const mark = stage.current!.parentElement!.querySelector('h1')!
    const box = mark.getBoundingClientRect()
    const width = Math.max(frame.width, frame.height * clip.videoWidth / clip.videoHeight)
    const x = frame.left + frame.width / 2 + width * .025 - (box.left + box.width / 2)
    const y = frame.top + frame.height / 2 - (box.top + box.height / 2)
    const scale = width * (tall ? .81 : .78) / box.width
    const centered = `translate(${x}px, ${y}px) scale(${scale})`
    const motion = glass ? null : mark.animate([
      { transform: centered, opacity: 1 },
      { transform: centered, opacity: 1, offset: .12, easing: 'cubic-bezier(.55,0,.11,1)' },
      { transform: 'none', opacity: 1, offset: .77 },
      { transform: 'none', opacity: 1 },
    ], { duration: transferMs, fill: 'both' })
    const finish = window.setTimeout(() => {
      if (document.activeElement === skip.current) mark.parentElement?.querySelector('a')?.focus({ preventScroll: true })
      onExit()
    }, transferMs)
    return () => { clearTimeout(finish); motion?.cancel() }
  }, [transfer, onExit, tall, glass])

  return (
    <div className="plaza" ref={stage} data-glass={glass || undefined} data-transfer={transfer || undefined}>
      <div className="plaza__view" aria-hidden>
        <video ref={video} preload="auto" muted playsInline disablePictureInPicture poster={file + '.webp'}
          src={file + (glass ? '-glass.mp4' : '.mp4')} onError={onExit} onEnded={() => setTransfer(true)} />
      </div>
      <div className="plaza__location" aria-hidden>
        <span>501</span>
        <div>Night City<strong>City Center</strong></div>
      </div>
      <button ref={skip} className="plaza__skip" type="button" onClick={() => {
          stage.current?.parentElement?.querySelector<HTMLElement>('.hero-x__actions a')?.focus({ preventScroll: true })
          onExit()
        }}>
        Skip intro <ChevronsRight aria-hidden size={22} />
      </button>
    </div>
  )
}
