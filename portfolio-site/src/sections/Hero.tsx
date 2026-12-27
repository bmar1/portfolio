import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, RotateCcw } from 'lucide-react'
import Plaza from '../components/Plaza'
import { CONTACT } from '../content/profile'
import { MIGRATION } from '../content/experience'

export type City = 'City Center' | 'Japantown' | 'Toronto'
const portrait = '(max-width: 760px) and (orientation: portrait)'
const portraitView = '/assets/express/window-portrait.webp'

function Skyline({ active }: { active: boolean }) {
  return (
    <div className="skyline" data-city="City Center">
      <picture>
        <source media={portrait} srcSet={portraitView} />
        <img src="/assets/express/window.webp" alt="" width={3840} height={2160} fetchPriority="high" />
      </picture>
      <WindowView active={active} />
    </div>
  )
}

const arrivalKey = '501:plaza'

function saveData() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } }
  return !!connection?.saveData
}

function firstArrival() {
  if (location.hash || document.hidden || history.state?.story || scrollY > 0 || saveData()) return false
  try { return !sessionStorage.getItem(arrivalKey) } catch { return false }
}

// The first frame is always available, including to visitors who disable motion.
// Start the larger loop only when the viewer is here and the short film has ended.
function WindowView({ active }: { active: boolean }) {
  const video = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const pane = video.current!
    if (!active || saveData()) return
    const screen = matchMedia(portrait)
    const play = () => {
      // The smaller movie has the same 45% crop as the phone poster.
      const src = screen.matches ? '/assets/express/window-portrait.mp4' : '/assets/express/window.mp4'
      if (pane.getAttribute('src') !== src) pane.src = src
      void pane.play().catch(() => { /* Keep the still if playback is blocked. */ })
    }
    play()
    screen.addEventListener('change', play)
    return () => {
      screen.removeEventListener('change', play)
      pane.pause()
    }
  }, [active])
  return (
    <video ref={video} className="window-view" muted loop playsInline tabIndex={-1}
      disablePictureInPicture onError={event => { event.currentTarget.hidden = true }} />
  )
}

export default function Hero({ still }: { still: boolean }) {
  const hero = useRef<HTMLElement>(null)
  const [awake, setAwake] = useState(false)
  const [arriving, setArriving] = useState(() => !still && firstArrival())
  const exit = useCallback(() => setArriving(false), [])
  useEffect(() => {
    if (!arriving) return
    try { sessionStorage.setItem(arrivalKey, 'yes') } catch { /* Optional storage */ }
  }, [arriving])

  useEffect(() => {
    const el = hero.current!
    let visible = false
    const sync = () => {
      const awake = visible && !document.hidden
      setAwake(awake)
      if (!awake) setArriving(false)
    }
    const observer = new IntersectionObserver(([entry]) => {
      // A fragment link can leave the last strip of the hero under the
      // fixed header. That should never start an offscreen download.
      visible = entry.intersectionRatio >= .2
      sync()
    }, { threshold: .2 })
    observer.observe(el)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  if (still && arriving) setArriving(false)

  const replay = () => {
    const pane = hero.current?.querySelector<HTMLVideoElement>('.window-view')
    if (pane?.readyState) pane.currentTime = 0
    hero.current?.scrollIntoView({ behavior: 'instant' })
    setArriving(true)
  }

  return (
    <section ref={hero} id="hero" className="hero-x" aria-label="Introduction" data-awake={awake || undefined} data-arriving={arriving || undefined}>
      <div className="hero-x__views" aria-hidden>
        <Skyline active={awake && !still && !arriving} />
        {!saveData() && <div className="weather" />}
      </div>
      {arriving && <Plaza onExit={exit} />}
      <div className="wrap hero-x__copy">
        <h1>
          <picture>
            <source media="(max-width: 760px)" srcSet="/assets/express/wordmark-760.webp 760w, /assets/express/wordmark.webp 1400w" sizes="96vw" />
            <img src="/assets/express/wordmark.webp" alt="Bilal Umar" width={1400} height={700}
              className="wordmark" fetchPriority="high" />
          </picture>
        </h1>
        <p className="hero-x__role">Software engineer in <span className="signal">Toronto.</span></p>
        <p>At Ontario Public Service, I migrated {MIGRATION.screens} configuration screens to .NET and React two weeks early.</p>
        <span className="availability">{CONTACT.availability.text}</span>
        <div className="hero-x__actions">
          <a className="cta" href="#experience">View experience <ArrowDown size={21} aria-hidden /></a>
          <a className="plain" href="/assets/Bilal_Umar_Resume_SWE.pdf" target="_blank" rel="noopener">
            Resume <ArrowUpRight size={21} aria-hidden />
          </a>
        </div>
      </div>
      {!still && !arriving && (
        <button type="button" className="intro-replay" aria-label="Replay intro"
          onClick={replay}>
          <RotateCcw size={18} aria-hidden /><span>Replay intro</span>
        </button>
      )}
    </section>
  )
}
