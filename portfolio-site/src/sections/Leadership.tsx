import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Eye, Layers3, Pause, Play, RotateCcw } from 'lucide-react'
import SignalText from '../components/SignalText'
import WorkshopScan from '../components/WorkshopScan'
import { REEL } from '../content/journey'
import { GROUPS } from '../content/leadership'
import '../styles/reel.css'

const AWS = GROUPS.find((group) => group.id === 'aws')!
const GDG = GROUPS.find((group) => group.id === 'gdg')!
const LAST = REEL.length - 1

function Workshop({ still }: { still: boolean }) {
  const stage = useRef<HTMLDivElement>(null)
  const [frame, setFrame] = useState(LAST)
  const [playing, setPlaying] = useState(false)
  const [behind, setBehind] = useState(false)
  const [opened, setOpened] = useState(false)
  const [requested, request] = useState<number | null>(null)
  const [missing, setMissing] = useState(false)
  const [coverReady, setCoverReady] = useState(false)
  const current = REEL[frame]
  if (still && playing) {
    setPlaying(false)
    request(null)
  }

  useEffect(() => {
    if (!playing) return
    const pause = () => { setPlaying(false); request(null) }
    let io: IntersectionObserver
    const observe = () => {
      io?.disconnect()
      const top = document.querySelector('header')!.offsetHeight
      io = new IntersectionObserver(([e]) => {
        if (e.intersectionRatio < .25) pause()
      }, { rootMargin: `-${top}px 0px 0px`, threshold: .25 })
      io.observe(stage.current!)
    }
    observe()
    window.addEventListener('resize', observe)
    document.addEventListener('visibilitychange', pause)
    return () => {
      io.disconnect()
      window.removeEventListener('resize', observe)
      document.removeEventListener('visibilitychange', pause)
    }
  }, [playing])

  // The clock belongs to the visible photo. Keep the preceding shot on
  // screen until the requested image is ready, even on a slow connection.
  useEffect(() => {
    if (requested === null) return
    const photo = stage.current!.querySelectorAll('img')[requested]
    let live = true
    const show = (failed: boolean) => {
      if (!live) return
      setMissing(failed)
      setFrame(requested)
      request(null)
    }
    photo.decode().then(() => show(false), () => show(true))
    return () => { live = false }
  }, [requested])

  useEffect(() => {
    if (!playing || requested !== null) return
    const timer = setTimeout(() => {
      if (frame === LAST) setPlaying(false)
      else request(frame + 1)
    }, current.duration)
    return () => clearTimeout(timer)
  }, [playing, frame, current, requested])

  // Bring both the viewfinder and the current caption into the reading area
  // on explicit input. Never chase the user during automatic playback.
  const frameWorkshop = (playback = false) => {
    const panel = stage.current!.parentElement!
    const { top, bottom, height } = panel.getBoundingClientRect()
    const bar = document.querySelector('header')!.offsetHeight
    if (top >= bar && bottom <= innerHeight) return
    const space = innerHeight - bar - height
    if (space < 0 && !playback) return
    window.scrollBy({ top: top - bar - Math.max(0, space / 2), behavior: 'instant' })
  }

  const step = (index: number) => {
    frameWorkshop()
    setOpened(true)
    setPlaying(false)
    request(index)
  }

  const play = () => {
    if (!playing) frameWorkshop(true)
    setOpened(true)
    request(!playing && frame === LAST ? 0 : null)
    setPlaying(!playing)
  }

  const perspective = (organizer: boolean) => {
    frameWorkshop()
    if (organizer === behind) return
    if (playing) { setPlaying(false); request(null) }
    setBehind(organizer)
  }

  return (
    <div className="workshop" data-layer={behind ? 'organizer' : 'room'}>
      <div className="workshop__title">
        <svg width="36" height="24" viewBox="0 0 36 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M1 18V8l6-6h22l6 6v10l-4 4h-8l-5-6-5 6H5Z" />
          <path d="M6 11h4m-2-2v5m15-3h7M3 6h30" />
        </svg>
        <strong>AWS 101</strong>
        <time dateTime="2026-10-28">28 OCT 2026</time>
      </div>
      <div ref={stage} className="workshop__stage" aria-busy={requested !== null} data-shot={current.name}>
        {REEL.map((s, i) => (opened || i === LAST) && (
          <picture key={s.name} hidden={i !== frame || missing}>
            <img src={`/assets/express/${s.file}.webp`} alt={s.alt} loading={opened ? 'eager' : 'lazy'}
              onLoad={i === LAST ? () => setCoverReady(true) : undefined}
              onError={() => { if (i === frame) setMissing(true) }} />
          </picture>
        ))}
        {behind && !missing && (frame !== LAST || coverReady) &&
          <WorkshopScan key={frame} stage={stage} cue={current.cue} target={current.target} />}
        {missing && <p>Photo unavailable: {current.alt}.</p>}
        {requested !== null && <small>Loading {REEL[requested].name}…</small>}
      </div>
      <div className="workshop__controls">
        {still ? (
          <button className="watch" onClick={() => step(frame === LAST ? 0 : LAST)}>
            {frame === LAST ? 'View workshop' : 'Group photo'}
          </button>
        ) : (
          <button className="watch" onClick={play}>
            {playing ? <Pause size={18} /> : frame === LAST ? <RotateCcw size={18} /> : <Play size={18} />}
            {playing ? 'Pause' : frame === LAST ? 'Replay workshop' : 'Resume'}
          </button>
        )}
        <button aria-label="Previous moment" onClick={() => step(((requested ?? frame) + LAST) % REEL.length)}><ChevronLeft /></button>
        <span>0{frame + 1} / 0{REEL.length}</span>
        <button aria-label="Next moment" onClick={() => step(((requested ?? frame) + 1) % REEL.length)}><ChevronRight /></button>
      </div>
      <div className="moments" role="group" aria-label="Moments from the workshop">
        {REEL.map((s, i) => (
          <button key={s.name} aria-pressed={frame === i} onClick={() => step(i)}>
            <span style={{ backgroundPositionX: `${i * 100 / LAST}%` }}>
              {playing && frame === i && requested === null && <i style={{ animationDuration: `${s.duration}ms` }} />}
            </span>
            {s.name}
          </button>
        ))}
      </div>
      <div className="perspective" role="group" aria-label="Workshop perspective">
        <button aria-pressed={!behind} onClick={() => perspective(false)}><Eye size={18} aria-hidden />In the room</button>
        <button aria-pressed={behind} onClick={() => perspective(true)}><Layers3 size={18} aria-hidden />Behind the scenes</button>
      </div>
      <p aria-live={playing ? 'off' : 'polite'}>{behind ? current.behind : current.room}</p>
    </div>
  )
}

export default function Leadership({ still }: { still: boolean }) {
  return (
    <section id="leadership" className="community" aria-labelledby="leadership-heading">
      <img className="community__scan" alt="" loading="lazy" src="/assets/express/lab-scan.webp" width="2048" height="1080" />
      <div className="wrap">
        <div className="community__copy">
          <div className="community__stop"><b className="route-number">501</b> Seneca Polytechnic</div>
          <h2 id="leadership-heading"><SignalText>Community</SignalText></h2>
          <h3>I founded Seneca’s AWS Student Builder Group.</h3>
          <p>I organized our first deployment lab and secured exam vouchers and AWS credits for students.</p>
          <ul className="community__results" aria-label="Group size and resources I secured">
            <li><b>18<span aria-hidden>→</span><span className="sr-only"> to </span>93</b> Meetup members</li>
            <li><b>20+</b> certification vouchers</li>
            <li><b>$400+</b> in AWS credits</li>
          </ul>
          <div className="community__links">
            <a href={AWS.url} target="_blank" rel="noopener noreferrer">AWS Seneca <ArrowUpRight size={17} /></a>
            <a href={AWS.outcomes[0].href} target="_blank" rel="noopener noreferrer">Meetup <ArrowUpRight size={17} /></a>
          </div>
        </div>
        <Workshop still={still} />
        <div className="before">
          <h3>Google Developer Groups</h3>
          <p>As president of Seneca’s chapter, I led hands-on workshops on AI and cloud computing.</p>
          <ul>{GDG.outcomes.map((o) => <li key={o.label}><b>{o.value}</b> {o.label}</li>)}</ul>
          <a href={GDG.outcomes[1].href} target="_blank" rel="noopener noreferrer">Beyond the Prompt <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
  )
}
