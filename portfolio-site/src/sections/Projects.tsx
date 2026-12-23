import { useCallback, useState } from 'react'
import { ArrowUpRight, House } from 'lucide-react'
import Modal from '../components/Modal'
import { BOARDS, type Board, type ProjectId } from '../content/journey'
import { PROJECTS, type Project } from '../content/projects'
import { useHashTarget } from '../utils/useHash'

const IDS: ProjectId[] = ['nest', 'plated']

const record = (id: ProjectId): Project => PROJECTS.find((p) => p.id === id)!

function Facade({ id }: { id: ProjectId }) {
  return id === 'nest' ? (
    <span className="facade facade--nest">
      <img src="/assets/express/lit-window.webp" alt="" width={1100} height={733} loading="lazy" />
      <i>
        <House strokeWidth={1.8} aria-hidden />
      </i>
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

/** Three stages, one lit at a time. The text beside it carries the meaning. */
function Trace({ id, step }: { id: ProjectId; step: number }) {
  const on = (n: number) => (n === step ? 'on' : undefined)
  return id === 'nest' ? (
    <svg viewBox="0 0 480 116" className="trace__map" aria-hidden>
      <g className={on(0)}>
        <path d="M46 58H128" />
        <circle cx="46" cy="58" r="11" />
      </g>
      <g className={on(1)}>
        <path d="M128 58L166 18H314L352 58M128 58L166 98H314L352 58" />
        <rect x="229" y="7" width="22" height="22" />
        <rect x="229" y="87" width="22" height="22" />
      </g>
      <g className={on(2)}>
        <path d="M352 58H434" />
        <path className="node" d="M434 43l15 15-15 15-15-15Z" />
      </g>
    </svg>
  ) : (
    <svg viewBox="0 0 480 116" className="trace__map" aria-hidden>
      <g className={on(0)}>
        <path d="M46 18H136L176 58M46 58H176M46 98H136L176 58" />
        <circle cx="46" cy="18" r="10" />
        <circle cx="46" cy="58" r="10" />
        <circle cx="46" cy="98" r="10" />
      </g>
      <g className={on(1)}>
        <path d="M176 58H304" />
        <path className="node" d="M240 37l19 11v20l-19 11-19-11V48Z" />
      </g>
      <g className={on(2)}>
        <path d="M304 58H434" />
        <rect x="423" y="47" width="22" height="22" />
      </g>
    </svg>
  )
}

function Panel({ board, hidden, onStory }: { board: Board; hidden: boolean; onStory: () => void }) {
  const [step, setStep] = useState(0)
  const project = record(board.id)
  return (
    <div className="panel-x" data-project={board.id} id={`${board.id}-panel`} hidden={hidden}>
      <div className="panel-x__copy">
        <h3>
          <span className="sr-only">{project.name}: </span>
          {board.headline}
        </h3>
        <p>{board.story}</p>
        <p>{board.standout}</p>
        <ul className="facts">
          {project.outcomes.slice(0, 2).map((o) => (
            <li key={o.label}>
              <b>{o.value}</b> {o.label}
            </li>
          ))}
        </ul>
        <div className="panel-x__links">
          <a href={project.href} target="_blank" rel="noopener noreferrer">
            Visit {project.name} <ArrowUpRight size={17} aria-hidden />
          </a>
          <a href={board.source} target="_blank" rel="noopener noreferrer">
            Code <ArrowUpRight size={17} aria-hidden />
          </a>
          <button type="button" onClick={onStory}>
            The full story
          </button>
        </div>
      </div>

      <div className="trace">
        <Trace id={board.id} step={step} />
        <div className="trace__steps" role="group" aria-label={`How ${project.name} works`}>
          {board.steps.map((s, i) => (
            <button key={s.name} type="button" aria-pressed={step === i} onClick={() => setStep(i)}>
              {s.name}
            </button>
          ))}
        </div>
        <p aria-live="polite">{board.steps[step].text}</p>
        <span className="code">{board.tech}</span>
      </div>
    </div>
  )
}

function Story({ board }: { board: Board }) {
  const p = record(board.id)
  return (
    <article className="story" data-project={board.id}>
      <h2>{p.name}</h2>
      <div className="story__body">
      <p className="story__lede">{p.why.text}</p>
      <ul className="facts">
        {p.outcomes.map((o) => (
          <li key={o.label}>
            <b>{o.value}</b> {o.label}
          </li>
        ))}
      </ul>
      <img src={board.shot} alt={p.alt} width={p.width} height={p.height} />
      <h3>Decisions</h3>
      <dl>
        {p.decisions.map((d) => (
          <div key={d.choice}>
            <dt>{d.choice}</dt>
            <dd>{d.reason}</dd>
          </div>
        ))}
      </dl>
      <h3>What I learned</h3>
      <ul>
        {p.learned.map((l) => (
          <li key={l.text}>{l.text}</li>
        ))}
      </ul>
      {p.rebuild && (
        <>
          <h3>Next time</h3>
          <p>{p.rebuild.text}</p>
        </>
      )}
      </div>
    </article>
  )
}

export default function Projects() {
  const [front, setFront] = useState<ProjectId>('nest')
  const [story, setStory] = useState<Board | null>(null)
  useHashTarget(IDS, useCallback((id: ProjectId) => setFront(id), []))

  return (
    <section id="projects" className="market" aria-labelledby="projects-heading">
      <img className="market__street" src="/assets/express/spadina.webp" alt="" width={1480} height={800} loading="lazy" />
      <div className="wrap">
        <h2 id="projects-heading">Projects</h2>
        <div className="rooftop" data-front={front}>
          {BOARDS.map((b) => (
            <button
              key={b.id}
              id={b.id}
              type="button"
              className="hoarding"
              aria-pressed={front === b.id}
              aria-controls={`${b.id}-panel`}
              aria-label={`${record(b.id).name}, ${b.headline}`}
              onClick={() => setFront(b.id)}
            >
              <Facade id={b.id} />
              {front !== b.id && <span className="hoarding__cue">Show {record(b.id).name}</span>}
            </button>
          ))}
        </div>
        {BOARDS.map((b) => (
          <Panel key={b.id} board={b} hidden={front !== b.id} onStory={() => setStory(b)} />
        ))}
      </div>
      {story && (
        <Modal label={`${record(story.id).name}, the full story`} onClose={() => setStory(null)}>
          <Story board={story} />
        </Modal>
      )}
    </section>
  )
}
