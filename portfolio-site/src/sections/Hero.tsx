import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, TramFront } from 'lucide-react'
import NcartTrain from '../components/NcartTrain'
import SignalText from '../components/SignalText'
import { CONTACT } from '../content/profile'
import { MIGRATION } from '../content/experience'

const VIEWS = {
  'City Center': '/assets/express/center-hd.webp',
  Japantown: '/assets/express/japantown-hd.webp',
  Toronto: '/assets/express/waterfront.webp',
}
export type City = keyof typeof VIEWS
const cities = Object.keys(VIEWS) as City[]
const portrait = '(max-width: 760px) and (orientation: portrait)'
const large = '(min-resolution: 1.4dppx), (min-width: 2000px), (min-height: 1220px)'
const portraitView = '/assets/express/center-portrait.webp'
const largeView = '/assets/express/center-uhd.webp'

function Skyline({ city }: { city: City }) {
  return (
    <picture className="skyline" data-city={city}>
      {city === 'City Center' && <>
        <source media={portrait} srcSet={portraitView} />
        <source media={large} srcSet={largeView} />
      </>}
      <img src={VIEWS[city]} alt="" width={1920} height={1080} fetchPriority="high" />
    </picture>
  )
}

function firstArrival() {
  if (location.hash || document.hidden) return false
  try { return !sessionStorage.getItem('501:arrived') } catch { return true }
}

interface Props {
  city: City
  onCity: (city: City) => void
  still: boolean
}

export default function Hero({ city, onCity, still }: Props) {
  const hero = useRef<HTMLElement>(null)
  const request = useRef(0)
  const [arriving, setArriving] = useState(() => !still && firstArrival())
  const [cut, setCut] = useState<City[]>([])
  // The stack is temporary scenery. A cancelled transition must never be
  // able to restore its old destination over the selected city.
  const layers = cut.includes(city) && !still ? cut : [city]
  const [pending, setPending] = useState<City | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    try { sessionStorage.setItem('501:arrived', 'yes') } catch { /* Storage is optional. */ }
    const el = hero.current!
    let visible = false
    const sync = () => {
      const awake = visible && !document.hidden
      el.toggleAttribute('data-awake', awake)
      if (!awake) { setArriving(false); setCut([]) }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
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

  const ride = async (next: City) => {
    const ticket = ++request.current
    setArriving(false)
    setError('')
    setPending(next === city ? null : next)
    if (next === city) return
    const image = new Image()
    image.src = next !== 'City Center' ? VIEWS[next]
      : matchMedia(portrait).matches ? portraitView
      : matchMedia(large).matches ? largeView : VIEWS[next]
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
    <section ref={hero} id="hero" className="hero-x" aria-label="Introduction" data-arriving={arriving || undefined}>
      <div className="hero-x__views" aria-hidden>
        {layers.map((view, i) => (
          <div key={view} className="wipe" data-covered={i > layers.indexOf(city) || undefined}>
            <div className="scenery">
              <Skyline city={view} />
              <div className="viaduct">
                <div className="viaduct__car" onAnimationEnd={() => setArriving(false)}>
                  <NcartTrain name={view === 'Japantown' ? 'NIGHT CITY' : '501 QUEEN'} streetcar={view === 'Toronto'} />
                </div>
              </div>
            </div>
            {i > 0 && <span className="pillar" />}
          </div>
        ))}
        <div className="weather" />
        <div className="locator" key={`locator-${city}`} data-cut={layers.length > 1 || undefined}>
          <span>{city === 'Toronto' ? 'Toronto' : 'Night City'}</span>
          <strong>{city === 'Toronto' ? 'Waterfront' : city}</strong>
          <svg viewBox="0 0 180 60" fill="none" stroke="currentColor">
            <path d="M180 1H58L15 44M180 5H120" />
            <path d="M3 50l7-7 7 7-7 7Z" strokeWidth="2" />
            <path d="M8 50h4" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <div className="wrap hero-x__copy">
        <h1>
          <picture>
            <source media="(max-width: 760px)" srcSet="/assets/express/wordmark-760.webp" />
            <img src="/assets/express/wordmark.webp" alt="Bilal Umar" width={1400} height={700}
              className="wordmark" fetchPriority="high" />
          </picture>
        </h1>
        <p className="hero-x__role">Backend developer in <SignalText>Toronto.</SignalText></p>
        <p>At Ontario Public Service, I migrated {MIGRATION.screens} configuration screens to .NET and React two weeks early.</p>
        <span className="availability">{CONTACT.availability.text}</span>
        <div className="hero-x__actions">
          <a className="cta" href="#experience">Experience <ArrowDown size={21} aria-hidden /></a>
          <a className="plain" href="/assets/Bilal_Umar_Resume_SWE.pdf" target="_blank" rel="noopener">
            Resume <ArrowUpRight size={21} aria-hidden />
          </a>
        </div>
      </div>
      <div className="wrap journey" role="group" aria-label="City view">
        <span className="route-name"><TramFront size={23} aria-hidden /><b className="route-number">501</b> Queen</span>
        {cities.map((name) => (
          <button key={name} type="button" aria-label={`Show ${name}`} aria-pressed={city === name}
            onClick={() => ride(name)}>
            <i />{name === 'Toronto' && <span>{city === name ? 'Now in' : 'Ride to'}</span>}{name}
            {name === 'Toronto' && <ArrowRight size={24} aria-hidden />}
          </button>
        ))}
        <output>{pending ? `Loading ${pending}…` : error}</output>
      </div>
    </section>
  )
}
