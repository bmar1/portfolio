import { useRef, useState, type ReactNode } from 'react'
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'
import Modal from '../components/Modal'
import { GDG_NOTE, REEL, SPOTS, type Spot } from '../content/journey'
import { GROUPS } from '../content/leadership'
import { getScrollBehavior } from '../utils/motion'
import '../styles/reel.css'

const AWS = GROUPS.find((g) => g.id === 'aws')!
const GDG = GROUPS.find((g) => g.id === 'gdg')!

const LAST = REEL.length - 1
/** Scroll left over at the end, so the group photo stays put for a moment. */
const HOLD = 0.4
const LENGTH = LAST + HOLD

interface SceneProps {
  index: number
  position: MotionValue<number>
  layout: string
  children: ReactNode
}

/** Each scene lies on top of the one before it and is wiped in by the scroll. */
function Scene({ index, position, layout, children }: SceneProps) {
  const still = useReducedMotion() === true
  const hidden = useTransform(position, (p) => {
    if (index === 0) return 0
    const t = Math.min(1, Math.max(0, (p - (index - 0.7)) / 0.55))
    return still ? (t < 0.5 ? 100 : 0) : (1 - t) * 100
  })
  const clipPath = useTransform(hidden, (h) => `inset(0 0 0 ${h}%)`)
  const x = useTransform(hidden, (h) => `${h}%`)
  const opacity = useTransform(hidden, (h) => (h > 0 && h < 100 ? 1 : 0))

  return (
    <>
      <motion.div className={`scene scene--${layout}`} style={{ clipPath }}>
        {children}
      </motion.div>
      <motion.div className="scene__edge" style={{ x, opacity }} aria-hidden />
    </>
  )
}

export default function Leadership() {
  const reel = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [spot, setSpot] = useState<Spot | null>(null)

  const { scrollYProgress } = useScroll({ target: reel, offset: ['start start', 'end end'] })
  const position = useTransform(scrollYProgress, (p) => p * LENGTH)
  const played = useTransform(position, (p) => `${(Math.min(p, LAST) / LAST) * 100}%`)
  useMotionValueEvent(position, 'change', (p) => setActive(Math.min(LAST, Math.max(0, Math.floor(p + 0.42)))))

  const go = (i: number, behavior: ScrollBehavior = getScrollBehavior()) => {
    const el = reel.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (i / LENGTH) * (el.offsetHeight - window.innerHeight), behavior })
  }

  return (
    <section id="leadership" className="reel-section" aria-labelledby="leadership-heading">
      <div className="reel" ref={reel} style={{ height: `${100 + LENGTH * 62}svh` }}>
        <div className="reel__stage">
          <div className="reel__scenes">
            {REEL.map((s, i) => (
              <Scene key={s.name} index={i} position={position} layout={s.layout}>
                {s.layout === 'finale' ? (
                  // The links sit in a scene that may be covered, so focus brings it into view.
                  <div className="finale" onFocus={() => active !== LAST && go(LAST, 'instant')}>
                    <div className="finale__photo">
                      <picture>
                        <source media="(max-width: 900px)" srcSet="/assets/express/crew-everyone.webp" />
                        <img src={s.src} alt={s.alt} width={s.width} height={s.height} loading="lazy" />
                      </picture>
                      {SPOTS.map((p) => (
                        <button
                          key={p.name}
                          type="button"
                          className={`spot spot--${p.id}`}
                          onClick={() => setSpot(p)}
                        >
                          <Plus size={16} aria-hidden /> {p.name}
                        </button>
                      ))}
                    </div>
                    <div className="wrap finale__text">
                      <div>
                        <h3>{s.title}</h3>
                        <p>{s.text}</p>
                      </div>
                      <ul>
                        {AWS.outcomes.map((o) => (
                          <li key={o.label}>
                            <b>{o.value}</b> {o.label}
                          </li>
                        ))}
                      </ul>
                      <p className="finale__links">
                        <a href={AWS.url} target="_blank" rel="noopener noreferrer">
                          awsseneca.com <ArrowUpRight size={17} aria-hidden />
                        </a>
                        <a href={AWS.outcomes[0].href} target="_blank" rel="noopener noreferrer">
                          Meetup <ArrowUpRight size={17} aria-hidden />
                        </a>
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <img
                      className="scene__photo"
                      src={s.src}
                      alt={s.alt}
                      width={s.width}
                      height={s.height}
                      style={{ objectPosition: s.focus }}
                      loading="lazy"
                    />
                    <div className="wrap scene__text">
                      <div>
                        {i === 0 ? <h2 id="leadership-heading">{s.title}</h2> : <h3>{s.title}</h3>}
                        <p>{s.text}</p>
                      </div>
                    </div>
                  </>
                )}
              </Scene>
            ))}
          </div>

          <div className="scrub">
            <div className="wrap scrub__inner">
              <div className="scrub__track" aria-hidden>
                <motion.span className="scrub__head" style={{ left: played }} />
              </div>
              <div className="scrub__stops" role="group" aria-label="Moments from the workshop">
                {REEL.map((s, i) => (
                  <button
                    key={s.name}
                    type="button"
                    aria-pressed={active === i}
                    style={{ left: `${(i / LAST) * 100}%` }}
                    onClick={() => go(i)}
                  >
                    <span>{s.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="before">
        <div className="wrap">
          <p className="before__board">GDG</p>
          <div>
            <h3>Before this</h3>
            <p>{GDG_NOTE}</p>
          </div>
          <ul>
            {GDG.outcomes.map((o) => (
              <li key={o.label}>
                <b>{o.value}</b> {o.label}
              </li>
            ))}
          </ul>
          <p className="before__links">
            <a href={GDG.outcomes[1].href} target="_blank" rel="noopener noreferrer">
              Beyond the Prompt, our AI workshop <ArrowUpRight size={17} aria-hidden />
            </a>
          </p>
        </div>
      </div>

      {spot && (
        <Modal label={spot.name} className="modal--spot" onClose={() => setSpot(null)}>
          <img src={spot.src} alt={spot.alt} />
          <div>
            <h3>{spot.name}</h3>
            <p>{spot.text}</p>
          </div>
        </Modal>
      )}
    </section>
  )
}
