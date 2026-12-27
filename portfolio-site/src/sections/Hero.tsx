import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, RotateCcw, TramFront } from 'lucide-react'
import Plaza from '../components/Plaza'
import { CONTACT } from '../content/profile'
import { MIGRATION } from '../content/experience'

const VIEWS = {
  'City Center': '/assets/express/window.webp',
  Japantown: '/assets/express/japantown-hd.webp',
  Toronto: '/assets/express/waterfront.webp',
}
export type City = keyof typeof VIEWS
const cities = Object.keys(VIEWS) as City[]
const portrait = '(max-width: 760px) and (orientation: portrait)'
const portraitView = '/assets/express/window-portrait.webp'

function Skyline({ city, active }: { city: City, active: boolean }) {
  return (
    <div className="skyline" data-city={city} data-lit={active && !saveData() || undefined}>
      <picture>
        {city === 'City Center' && <source media={portrait} srcSet={portraitView} />}
        <img src={VIEWS[city]} alt="" width={1920} height={1080} fetchPriority="high" />
      </picture>
      {city === 'City Center' && <WindowView active={active} />}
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
    if (!pane.src) pane.src = '/assets/express/window.mp4'
    void pane.play().catch(() => { /* Keep the still on browsers that block playback. */ })
    return () => pane.pause()
  }, [active])
  return (
    <video ref={video} className="window-view" muted loop playsInline tabIndex={-1}
      disablePictureInPicture onError={event => { event.currentTarget.hidden = true }} />
  )
}

interface Props {
  city: City
  onCity: (city: City) => void
  still: boolean
}

export default function Hero({ city, onCity, still }: Props) {
  const hero = useRef<HTMLElement>(null)
  const route = useRef<HTMLDivElement>(null)
  const request = useRef(0)
  const [awake, setAwake] = useState(false)
  const [arriving, setArriving] = useState(() => !still && firstArrival())
  const exit = useCallback(() => setArriving(false), [])
  useEffect(() => {
    if (!arriving) return
    try { sessionStorage.setItem(arrivalKey, 'yes') } catch { /* Optional storage */ }
  }, [arriving])
  const [cut, setCut] = useState<City[]>([])
  // The stack is temporary scenery. A cancelled transition must never be
  // able to restore its old destination over the selected city.
  const layers = cut.includes(city) && !still ? cut : [city]
  const [pending, setPending] = useState<City | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const el = hero.current!
    let visible = false
    const sync = () => {
      const awake = visible && !document.hidden
      setAwake(awake)
      if (!awake) { setArriving(false); setCut([]) }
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

  // Keep both sides of an interrupted cut mounted. CSS reverses the moving
  // masks from their current positions, even on a rapid three-stop journey.
  useEffect(() => {
    if (!cut.length) return
    let live = true
    const cuts = [...hero.current!.querySelectorAll('.wipe')].flatMap((el) => el.getAnimations())
    Promise.allSettled(cuts.map((cut) => cut.finished)).then(() => {
      if (live) setCut((active) => active === cut ? [] : active)
    })
    return () => { live = false }
  }, [cut])

  if (still && arriving) setArriving(false)
  if (still && cut.length) setCut([])

  // The little carriage rides above the selected label. Measure the text
  // instead of the button, which includes the connecting line on desktop.
  useLayoutEffect(() => {
    const strip = route.current!
    const label = strip.querySelector<HTMLElement>('[aria-pressed=true] span')!
    const place = () => {
      const box = label.getBoundingClientRect()
      const center = box.left + box.width / 2 - strip.getBoundingClientRect().left
      strip.style.setProperty('--station', center + 'px')
    }
    place()
    const observer = new ResizeObserver(place)
    observer.observe(strip)
    strip.querySelectorAll('button, .route-name').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [city])

  const replay = () => {
    // A late decode must not change the view under the City Center title.
    request.current++
    setPending(null)
    setError('')
    setCut([])
    onCity('City Center')
    const pane = hero.current?.querySelector<HTMLVideoElement>('.window-view')
    if (pane?.readyState) pane.currentTime = 0
    hero.current?.scrollIntoView({ behavior: 'instant' })
    setArriving(true)
  }

  const ride = async (next: City) => {
    const ticket = ++request.current
    setArriving(false)
    setError('')
    setPending(next === city ? null : next)
    if (next === city) return
    const image = new Image()
    image.src = next === 'City Center' && matchMedia(portrait).matches ? portraitView : VIEWS[next]
    try {
      await image.decode()
      if (ticket !== request.current || !hero.current) return
      const animate = !still && !document.hidden && hero.current.getBoundingClientRect().bottom > 0
      setCut((active) => {
        if (!animate) return []
        const stack = active.includes(city) ? active : [city]
        return stack.includes(next) ? [...stack] : [...stack, next]
      })
      onCity(next)
    } catch {
      if (ticket === request.current) setError(`Couldn’t load ${next}. Choose the stop to retry.`)
    } finally {
      if (ticket === request.current) setPending(null)
    }
  }

  return (
    <section ref={hero} id="hero" className="hero-x" aria-label="Introduction" data-awake={awake || undefined} data-arriving={arriving || undefined}>
      <div className="hero-x__views" aria-hidden>
        {layers.map((view, i) => (
          <div key={view} className="wipe" data-covered={i > layers.indexOf(city) || undefined}>
            <div className="scenery">
              <Skyline city={view} active={awake && !still && !arriving && view === city} />
            </div>
            {i > 0 && <span className="pillar" />}
          </div>
        ))}
        {!saveData() && <div className="weather" />}
      </div>
      {arriving && <Plaza onExit={exit} />}
      <div className="wrap hero-x__copy">
        <h1>
          <picture>
            <source media="(max-width: 760px)" srcSet="/assets/express/wordmark-760.webp" />
            <img src="/assets/express/wordmark.webp" alt="Bilal Umar" width={1400} height={700}
              className="wordmark" fetchPriority="high" />
          </picture>
        </h1>
        <p className="hero-x__role">Backend developer in <span className="signal">Toronto.</span></p>
        <p>At Ontario Public Service, I migrated {MIGRATION.screens} configuration screens to .NET and React two weeks early.</p>
        <span className="availability">{CONTACT.availability.text}</span>
        <div className="hero-x__actions">
          <a className="cta" href="#experience">View experience <ArrowDown size={21} aria-hidden /></a>
          <a className="plain" href="/assets/Bilal_Umar_Resume_SWE.pdf" target="_blank" rel="noopener">
            Resume <ArrowUpRight size={21} aria-hidden />
          </a>
        </div>
      </div>
      <div ref={route} className="wrap journey" role="group" aria-label="City view">
        <span className="route-name"><TramFront size={23} aria-hidden /><b className="route-number">501</b> Queen</span>
        {cities.map((name, index) => (
          <button key={name} type="button" aria-label={`Show ${name}`} aria-pressed={city === name}
            onClick={() => ride(name)}
            onKeyDown={event => {
              if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
              const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
              if (!step) return
              event.preventDefault()
              const next = (index + step + cities.length) % cities.length
              route.current?.querySelectorAll('button')[next].focus({ preventScroll: true })
              void ride(cities[next])
            }}>
            <i /><span>{name}</span>
          </button>
        ))}
        <output data-loading={!!pending || undefined}>{pending ? `Loading ${pending}…` : error}</output>
        <span className="locator" aria-live="polite">
          {city === 'Toronto' ? 'Toronto Waterfront' : `Night City, ${city}`}
        </span>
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
