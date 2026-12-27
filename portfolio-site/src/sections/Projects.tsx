import { useCallback, useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import Modal from '../components/Modal'
import SignalText from '../components/SignalText'
import { NestExample, PlatedExample } from '../components/ProjectExamples'
import { BOARDS, type ProjectId } from '../content/journey'
import { PROJECTS } from '../content/projects'
import { selectHash, useHashTarget } from '../utils/useHash'
import type { City } from './Hero'
import '../styles/market.css'

const IDS = ['projects', 'nest', 'plated'] as const
const VIEWS: Record<City, string> = {
  'City Center': 'skyline-1280',
  Japantown: 'japantown',
  Toronto: 'spadina',
}
const boards = BOARDS.map((board) => ({
  ...PROJECTS.find((p) => p.id === board.id)!,
  ...board,
}))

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

export function ProjectStory({ id, onClose }: { id: ProjectId; onClose: () => void }) {
  const p = boards.find((b) => b.id === id)!
  return (
    <Modal label={`${p.name}, the full story`} onClose={onClose}>
      <article className="story" data-project={id}>
        <h2>{p.name}</h2>
        <div className="story__body">
          <p className="story__lede">{p.why.text}</p>
          <p>{p.contribution}</p>
          <ul className="facts">
            {p.outcomes.map((o) => <li key={o.label}><b>{o.value}</b> {o.label}</li>)}
          </ul>
          <img src={p.shot} alt={p.alt} width={id === 'nest' ? 1600 : 1245} height={id === 'nest' ? 873 : 783} />
          <h3>Decisions</h3>
          <dl>
            {p.decisions.map((d) => (
              <div key={d.choice}><dt>{d.choice}</dt><dd>{d.reason}</dd></div>
            ))}
          </dl>
          <h3>What I learned</h3>
          <ul>{p.learned.map((l) => <li key={l.text}>{l.text}</li>)}</ul>
          {p.rebuild && <><h3>Next time</h3><p>{p.rebuild.text}</p></>}
          <a href={p.source} target="_blank" rel="noopener noreferrer">Read the code on GitHub <ArrowUpRight size={17} /></a>
        </div>
      </article>
    </Modal>
  )
}

interface Props {
  city: City
  onExplore: (id: ProjectId) => void
  onStory: (id: ProjectId) => void
}

export default function Projects({ city, onExplore, onStory }: Props) {
  const [front, setFront] = useState<ProjectId>('nest')
  const select = useCallback((id: typeof IDS[number]) => {
    setFront(id === 'projects' ? 'nest' : id)
    if (id !== 'projects') onExplore(id)
  }, [onExplore])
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
          {boards.map((b) => (
            <button key={b.id} id={b.id} type="button" className="hoarding"
              aria-pressed={front === b.id} aria-controls={`${b.id}-panel`}
              aria-label={`${b.name}, ${b.headline}`} onClick={() => { selectHash(b.id); select(b.id) }}>
              <Facade id={b.id} />
              {front !== b.id && <span className="hoarding__cue">Show {b.name} <ArrowDown size={15} aria-hidden /></span>}
            </button>
          ))}
        </div>
        {boards.map((b) => {
          const proof = b.outcomes[b.proof]
          return (
            <div key={b.id} className="panel-x" data-project={b.id} id={`${b.id}-panel`} hidden={front !== b.id}
              onClick={() => onExplore(b.id)}>
              <div className="panel-x__copy">
                <h3><span className="sr-only">{b.name}: </span>{b.headline}</h3>
                <p>{b.story}</p>
                <p className="volume"><strong>{proof.value}</strong> {proof.label}</p>
                <div className="panel-x__links">
                  <a className="cta" href={b.href} target="_blank" rel="noopener noreferrer">
                    Visit {b.name} <ArrowUpRight size={18} aria-hidden />
                  </a>
                  <a href={b.source} target="_blank" rel="noopener noreferrer">
                    Source code <ArrowUpRight size={17} aria-hidden />
                  </a>
                  <button type="button" onClick={() => onStory(b.id)}>The full story</button>
                </div>
              </div>
              {b.id === 'nest' ? <NestExample /> : <PlatedExample />}
            </div>
          )
        })}
      </div>
    </section>
  )
}
