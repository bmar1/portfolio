import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, Download, TramFront } from 'lucide-react'
import NcartTrain from '../components/NcartTrain'
import { CONTACT } from '../content/profile'
import { prefersReducedMotion } from '../utils/motion'

const VIEWS = [
  { name: 'City Center', src: '/assets/express/skyline-1920.webp' },
  { name: 'Japantown', src: '/assets/express/japantown.webp' },
  { name: 'Toronto', src: '/assets/express/toronto.webp' },
]

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const train = useRef<SVGSVGElement>(null)
  const [view, setView] = useState(0)
  const [ready, setReady] = useState(false)
  const still = useReducedMotion() === true

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const depart = useTransform(scrollYProgress, [0, 1], ['0%', still ? '0%' : '55%'])
  const drift = useTransform(scrollYProgress, [0, 1], ['0%', still ? '0%' : '10%'])

  const pullIn = () => {
    const car = train.current
    if (!car || prefersReducedMotion()) return
    car.getAnimations().forEach((a) => a.cancel())
    car.animate([{ transform: 'translateX(-115%)' }, { transform: 'translateX(0)' }], {
      duration: 2100,
      easing: 'cubic-bezier(.23,1,.32,1)',
    })
  }

  useEffect(() => {
    pullIn()
    // The other two views wait until the first one has had the connection.
    const t = window.setTimeout(() => setReady(true), 2000)
    return () => window.clearTimeout(t)
  }, [])

  const ride = (next: number) => (e: MouseEvent) => {
    setReady(true)
    setView(next)
    // detail is 0 for keyboard presses, which should not wait on a train.
    if (e.detail) pullIn()
  }

  return (
    <section id="hero" ref={ref} className="hero-x" aria-label="Introduction">
      <motion.div className="hero-x__views" style={{ y: drift }} aria-hidden>
        <picture>
          <source media="(max-width: 760px)" srcSet="/assets/express/skyline-1280.webp" />
          <img src={VIEWS[0].src} alt="" width={1920} height={1080} />
        </picture>
        {ready &&
          VIEWS.slice(1).map((v, i) => (
            <img key={v.name} src={v.src} alt="" data-on={view === i + 1 || undefined} />
          ))}
      </motion.div>

      <div className="viaduct" aria-hidden>
        <motion.div className="viaduct__car" style={{ x: depart }}>
          <NcartTrain ref={train} name={VIEWS[view].name === 'Toronto' ? '501 QUEEN' : 'NCART'} />
        </motion.div>
      </div>

      <div className="wrap hero-x__copy">
        <h1>
          <picture>
            <source media="(max-width: 760px)" srcSet="/assets/express/wordmark-760.webp" />
            <img
              src="/assets/express/wordmark.webp"
              alt="Bilal Umar"
              width={1400}
              height={700}
              className="wordmark wordmark-idle"
              fetchPriority="high"
            />
          </picture>
        </h1>
        <p>
          Backend engineer in Toronto, studying at Seneca.
          <br />
          Co-op at Ontario Public Service.
          <br />
          {CONTACT.availability.text}.
        </p>
        <div className="hero-x__actions">
          <a className="cta" href="#experience">
            Experience <ArrowDown size={20} aria-hidden />
          </a>
          <a className="plain" href="/assets/Bilal_Umar_Resume_SWE.pdf" target="_blank" rel="noopener">
            Resume <Download size={17} aria-hidden />
          </a>
        </div>
      </div>

      <div className="journey">
        <span className="journey__name">
          <TramFront size={20} aria-hidden />
          <output>{VIEWS[view].name}</output>
        </span>
        <div className="journey__line" role="group" aria-label="City view">
          {VIEWS.map((v, i) => (
            <button
              key={v.name}
              type="button"
              aria-label={`Show ${v.name}`}
              aria-pressed={view === i}
              onClick={ride(i)}
            >
              <i />
            </button>
          ))}
        </div>
        <button
          type="button"
          className="journey__next"
          aria-label="Next city view"
          onClick={ride((view + 1) % VIEWS.length)}
        >
          <ArrowRight size={20} aria-hidden />
        </button>
      </div>
    </section>
  )
}
