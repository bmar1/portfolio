import { useCallback, useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import SignalText from '../components/SignalText'
import { NestExample, PlatedExample } from '../components/ProjectExamples'
import { BOARDS, type ProjectId } from '../content/projects'
import { selectHash, useHashTarget } from '../utils/useHash'
import type { City } from './Hero'
import '../styles/market.css'

const IDS = ['projects', 'nest', 'plated'] as const
const VIEWS: Record<City, string> = {
  'City Center': 'skyline-1280',
  Japantown: 'japantown',
  Toronto: 'spadina',
}

function Facade({ id }: { id: ProjectId }) {
  return id === 'nest' ? (
    <span className="facade facade--nest">
      <img src="/assets/express/lit-window.webp" alt="" width={1100} height={733} loading="lazy" />
      <b>Nest</b>
      <em>Toronto rentals</em>
    </span>
  ) : (
    <span className="facade facade--plated">
      <img src="/assets/express/meal.webp" alt="" width={700} height={700} loading="lazy" />
      <b>Plated</b>
      <em>Meal planner</em>
    </span>
  )
}

export default function Projects({ city }: { city: City }) {
  const [front, setFront] = useState<ProjectId>('nest')
  const select = useCallback((id: typeof IDS[number]) => {
    setFront(id === 'projects' ? 'nest' : id)
  }, [])
  useHashTarget(IDS, select)

  return (
    <section id="projects" className="market" aria-labelledby="projects-heading">
      <img className="market__street" src={`/assets/express/${VIEWS[city]}.webp`}
        alt="" width={1480} height={800} loading="lazy" />
      <div className="wrap">
        <div className="stop-heading">
          <h2 id="projects-heading"><SignalText>Projects</SignalText></h2>
          <p className={city === 'Toronto' ? 'stop-location street-sign' : 'stop-location'}>
            <b className="route-number">501</b> {city === 'Toronto' ? 'Queen & Spadina' : city}
          </p>
        </div>
        <div className="rooftop">
          {BOARDS.map((b) => (
            <button key={b.id} id={b.id} type="button" className="hoarding"
              aria-pressed={front === b.id} aria-controls={`${b.id}-panel`}
              aria-label={`${b.name}, ${b.headline}`} onClick={() => { selectHash(b.id); select(b.id) }}>
              <Facade id={b.id} />
              {front !== b.id && <span className="hoarding__cue">Show {b.name} <ArrowDown size={15} aria-hidden /></span>}
            </button>
          ))}
        </div>
        {BOARDS.map((b) => (
          <div key={b.id} className="panel-x" data-project={b.id} id={`${b.id}-panel`} hidden={front !== b.id}>
            <div className="panel-x__copy">
              <h3><span className="sr-only">{b.name}: </span>{b.headline}</h3>
              <p className="volume"><strong>{b.metric.value}</strong> {b.metric.label}</p>
              <a className="cta" href={b.href} target="_blank" rel="noopener noreferrer">
                Visit {b.name} <ArrowUpRight size={18} aria-hidden />
              </a>
            </div>
            {b.id === 'nest' ? <NestExample /> : <PlatedExample />}
          </div>
        ))}
      </div>
    </section>
  )
}
