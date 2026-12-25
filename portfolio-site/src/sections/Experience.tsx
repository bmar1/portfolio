import { useCallback, useState } from 'react'
import { ArrowDown, ChevronDown } from 'lucide-react'
import DistrictMap from '../components/DistrictMap'
import SignalText from '../components/SignalText'
import { MIGRATION, ROLES } from '../content/experience'
import { STOPS } from '../content/journey'
import { selectHash, useHashTarget } from '../utils/useHash'
import type { City } from './Hero'

const JOBS = STOPS.map((stop) => ({ ...ROLES.find((r) => r.id === stop.id)!, ...stop }))
const IDS = ['experience', ...JOBS.map((j) => j.id)]

export default function Experience({ still, city }: { still: boolean; city: City }) {
  const [active, setActive] = useState('ops')
  useHashTarget(IDS, useCallback((id: string) => setActive(id === 'experience' ? 'ops' : id), []))

  const select = (id: string, fromMap = false) => {
    selectHash(id)
    setActive(id)
    // Wait for the old story to collapse before locating the new heading.
    requestAnimationFrame(() => {
      const title = document.querySelector<HTMLElement>(`#${id} button`)
      if (!title) return
      const box = title.getBoundingClientRect()
      if (fromMap && matchMedia('(max-width: 960px)').matches) title.focus({ preventScroll: true })
      if (box.top < 86 || box.bottom + 110 > innerHeight) title.scrollIntoView({ block: 'start' })
    })
  }

  return (
    <section id="experience" className="work" aria-labelledby="experience-heading">
      <div className="wrap">
        <div className="work__list">
          <h2 id="experience-heading"><SignalText>Experience</SignalText></h2>
          <p id="about">Computer Programming &amp; Analysis at Seneca Polytechnic · Graduating August 2027</p>
          {JOBS.map((job) => {
            const open = active === job.id
            const ops = job.id === 'ops'
            return (
              <article key={job.id} className="job" id={job.id} data-open={open || undefined}>
                <h3>
                  <button type="button" aria-expanded={open} aria-controls={`${job.id}-story`}
                    onClick={() => select(job.id)}>
                    <span className="job__org">{job.org.replace(' Enterprise Inc.', ' Enterprise')}</span>
                    <span className="job__date">{job.dates.replace('Incoming ', '')}</span>
                    <span className="job__title">{job.title}{job.upcoming && <em>Incoming</em>}</span>
                    <ChevronDown className="job__chevron" size={20} aria-hidden />
                  </button>
                </h3>
                {!open && !job.upcoming && <p className="job__proof">{ops ? job.summary : job.points[job.id === 'sikh-sparks' ? 0 : 2]}</p>}
                <div className="job__story" id={`${job.id}-story`} hidden={!open}>
                  {ops ? (
                    <>
                      <p className="migration">I migrated <strong>{MIGRATION.screens} configuration screens</strong> to .NET and React for a ticketing system used by <strong>{MIGRATION.users} Ministry of Finance staff.</strong></p>
                      <p>{job.points[1]}</p>
                      <details>
                        <summary>See the testing workflow</summary>
                        <p>I split the migration across coding agents. When verification failed, the agent repaired the change and reran the full-stack checks before review.</p>
                        <p>{job.points[2]}</p>
                      </details>
                    </>
                  ) : job.upcoming ? <p>{job.summary}</p> : (
                    <>
                      <p>{job.summary}</p>
                      <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
                      {job.id === 'sikh-sparks' && <a href="#plated">Compare API integration in Plated <ArrowDown size={17} aria-hidden /></a>}
                    </>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
      <DistrictMap active={active} stops={JOBS} onSelect={(id) => select(id, true)} still={still} />
      <div className="map-key">
        <b className="route-number">501</b>
        {city === 'City Center' ? 'Night City Express' : `Via ${city}`}
        <span>Completed</span><span>Incoming</span>
      </div>
    </section>
  )
}
