import { useCallback, useState } from 'react'
import { ArrowDown, ChevronDown } from 'lucide-react'
import DistrictMap from '../components/DistrictMap'
import { ROLES } from '../content/experience'
import { STOPS } from '../content/journey'
import { getScrollBehavior } from '../utils/motion'
import { useHashTarget } from '../utils/useHash'

const JOBS = STOPS.map((stop) => ({ ...ROLES.find((r) => r.id === stop.id)!, ...stop }))
const IDS = JOBS.map((j) => j.id)
const PINS = JOBS.map(({ id, district, org }) => ({ id, district, org }))

export default function Experience() {
  const [active, setActive] = useState('ops')
  useHashTarget(IDS, useCallback((id: string) => setActive(id), []))

  const selectFromMap = (id: string) => {
    setActive(id)
    // On a phone the map sits below the list, so bring the role back into view.
    if (!window.matchMedia('(max-width: 760px)').matches) return
    const title = document.querySelector<HTMLElement>(`#${id} button`)
    title?.focus({ preventScroll: true })
    title?.scrollIntoView({ behavior: getScrollBehavior(), block: 'center' })
  }

  return (
    <section id="experience" className="work" aria-labelledby="experience-heading">
      <DistrictMap active={active} stops={PINS} onSelect={selectFromMap} />
      <div className="wrap">
        <div className="work__list">
          <h2 id="experience-heading">Experience</h2>
          <p id="about" className="work__intro">
            I’m studying Computer Programming &amp; Analysis at Seneca, graduating August 2027. Here’s where I’ve worked, and what’s next.
          </p>
          {JOBS.map((job) => {
            const open = active === job.id
            return (
              <article key={job.id} id={job.id} className="job" data-open={open || undefined}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`${job.id}-story`}
                    onClick={() => setActive(job.id)}
                  >
                    {job.logo ? (
                      <img src={job.logo} alt="" width={48} height={48} />
                    ) : (
                      <span className="job__dot" aria-hidden />
                    )}
                    <span className="job__org">{job.org.replace(' Enterprise Inc.', ' Enterprise')}</span>
                    <span className="job__date">{job.dates.replace('Incoming ', '')}</span>
                    <span className="job__title">
                      {job.title}
                      {job.upcoming && <em>Incoming</em>}
                    </span>
                    {!open && job.outcomes[0] && (
                      <span className="job__proof">
                        <b>{job.outcomes[0].value}</b> {job.outcomes[0].label}
                      </span>
                    )}
                    <ChevronDown className="job__chevron" size={20} aria-hidden />
                  </button>
                </h3>
                <div id={`${job.id}-story`} className="job__story" hidden={!open}>
                  <p>{job.story}</p>
                  {job.initiative && (
                    <aside>
                      <h4>{job.initiative.title}</h4>
                      <p>{job.initiative.text}</p>
                    </aside>
                  )}
                  {job.outcomes.length > 0 && (
                    <ul className="facts">
                      {job.outcomes.map((o) => (
                        <li key={o.label}>
                          <b>{o.value}</b> {o.label}
                        </li>
                      ))}
                    </ul>
                  )}
                  {job.link && (
                    <div className="job__foot">
                      <span className="code">{job.tech}</span>
                      <a href={`#${job.link.project}`}>
                        {job.link.label} <ArrowDown size={16} aria-hidden />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
