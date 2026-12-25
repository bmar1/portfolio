import { useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'

// A small deterministic queue-mode fixture. Collection never scores; a results
// poll can finalize a terminal job once, even if the caller polls again.
type Source = number | 'waiting' | 'failed'
interface Search {
  a: Source
  b: Source
  polls: number
  result?: number[]
}

function poll(search: Search): Search {
  const next = { ...search, polls: search.polls + 1 }
  if (search.result || search.a === 'waiting' || search.b === 'waiting') return next
  const saved = (Number(search.a) || 0) + (Number(search.b) || 0)
  // Fixture IDs are already ordered by preference; no invented scoring weights.
  next.result = Array.from({ length: Math.min(saved, 20) }, (_, i) => i + 1)
  return next
}

function status(job: Search | null) {
  if (!job) return 'Run a Toronto search, or take one listing site offline. The workers collect listings independently.'
  if (!job.result) return 'PROCESSING. Site A saved 25 listings. The API still has to wait for site B to finish or fail.'
  if (!job.result.length) return 'Both sites failed. There are no usable listings to rank. Retry the search.'
  if (job.polls > 2) return `Poll ${job.polls}: the same ${job.result.length} matches came back. The API reused the scores from the first pass.`
  return job.b === 'failed'
    ? 'One site failed. On the next poll, the API ranked the 25 saved listings and returned the best 20.'
    : 'Both sites finished. On the next poll, the API ranked all 40 saved listings and returned the best 20.'
}

function sourceText(source?: Source) {
  if (typeof source === 'number') return `${source} saved`
  return source === 'failed' ? 'Failed' : 'Waiting'
}

export function NestExample() {
  const [job, setJob] = useState<Search | null>(null)
  const next = useRef<HTMLButtonElement>(null)
  const start = () => setJob(poll({ a: 25, b: 'waiting', polls: 0 }))
  const finish = (a: Source, b: Source) => {
    setJob(poll({ a, b, polls: job?.polls ?? 1 }))
    next.current?.focus({ preventScroll: true })
  }
  const returned = job?.result?.length
  const action = !job ? 'Run example' : !job.result ? 'Finish site B' : returned ? 'Poll again' : 'Retry'
  return (
    <div className="example" data-run={job ? (returned === 0 ? 'empty' : job.b === 'failed' ? 'partial' : returned ? 'both' : 'waiting') : undefined}>
      <h4>What if one site fails?<span>Simulation</span></h4>
      <div className="diagram" key={`${job?.a}-${job?.b}`} aria-hidden>
        <svg viewBox="0 0 650 176" fill="none" strokeWidth="3.5" strokeLinejoin="round">
          <path d="M42 88H106" />
          {([job?.a, job?.b] as const).map((source, i) => (
            <g key={i} transform={i ? 'translate(0 176) scale(1 -1)' : undefined}
              className={source === 'failed' ? 'failed' : typeof source === 'number' ? 'saved' : ''}>
              <path d="M106 88L146 48H235" />
              {source === 'failed' ? <path className="cross" d="M232 39l18 18m-18 0 18-18" /> : (
                <>
                  <rect className="window" x="232" y="39" width="18" height="18" />
                  <path className="branch" pathLength="1" d="M250 48H337L377 88" />
                </>
              )}
            </g>
          ))}
          <g className={returned ? 'saved' : ''}>
            <path d="M377 88H589" />
            <path d="M423 74L437 88L423 102L409 88Z" fill="var(--night)" />
          </g>
          <circle cx="42" cy="88" r="11" fill="var(--night)" />
          <circle cx="589" cy="88" r="15" stroke={returned ? 'var(--yellow)' : undefined} fill="var(--night)" />
          {!!returned && <circle cx="589" cy="88" r="7" fill="var(--yellow)" stroke="none" />}
        </svg>
        <span>Search</span>
        <span className={job?.a === 'failed' ? 'failed' : ''}>Site A · {sourceText(job?.a)}</span>
        <span className={job?.b === 'failed' ? 'failed' : ''}>Site B · {sourceText(job?.b)}</span>
        <span>API {returned ? 'ranks' : 'poll'}</span><span>{returned ? `Top ${returned}` : returned === 0 ? 'Empty' : 'Results'}</span>
      </div>
      <p role="status">{status(job)}</p>
      <div className="choices">
        <button ref={next} onClick={() => {
          if (!job || returned === 0) start()
          else if (!job.result) finish(25, 15)
          else setJob(poll(job))
        }}>{action}</button>
        {!job?.result && <button onClick={() => finish(25, 'failed')}>Fail one source</button>}
        {!job && <button onClick={() => finish('failed', 'failed')}>Fail both</button>}
        {job && <button onClick={() => { setJob(null); next.current?.focus({ preventScroll: true }) }}><RotateCcw size={17} /> Reset example</button>}
      </div>
      <details>
        <summary>How it works</summary>
        RabbitMQ sends one collection task per site to workers on GKE. A results poll waits for every task
        to finish or fail. A row lock keeps two requests from scoring the same job twice.
      </details>
    </div>
  )
}

const prices = [
  { label: 'Already in plan', step: 0, text: 'Rice is already on the list. Plated reuses its price without reading the database.' },
  { label: 'Fresh stored price', step: 1, text: 'No price in the plan. The stored price for rice is still valid, so Plated reuses it.' },
  { label: 'Expired price', step: 2, text: 'No price in the plan. The database price expired, so Plated refreshes it and saves the new price.' },
  { label: 'Refresh fails', step: 2, text: 'The stored price expired and the lookup failed. Rice has no available price. Plated does not reuse the stale value.' },
]

export function PlatedExample() {
  const [price, setPrice] = useState(prices[0])
  return (
    <div className="example">
      <h4>Does rice need a price lookup?<span>Simulation</span></h4>
      <ol className="lookup" aria-label="Lookup path">
        {['Meal plan', 'Database', 'Price API'].map((label, i) => (
          <li key={label} data-reached={i <= price.step} aria-current={i === price.step ? 'step' : undefined}>{label}</li>
        ))}
      </ol>
      <p role="status"><strong>External calls: {price.step === 2 ? 1 : 0}.</strong> {price.text}</p>
      <div className="choices">
        {prices.map((p) => <button key={p.label} aria-pressed={price === p} onClick={() => setPrice(p)}>{p.label}</button>)}
      </div>
      <details>
        <summary>How it works</summary>
        Recipe data comes from TheMealDB. Plated checks local prices first, then stored ingredients,
        before asking Walmart for pricing. The older Nutritionix integration is deprecated.
      </details>
    </div>
  )
}
