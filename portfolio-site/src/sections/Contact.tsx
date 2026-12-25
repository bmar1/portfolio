import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import type { ProjectId } from '../content/journey'
import { PROJECTS } from '../content/projects'
import Terminal from '../components/Terminal'
import TextPortrait from '../components/TextPortrait'
import SignalText from '../components/SignalText'
import '../styles/call.css'

interface Props {
  lastProject: ProjectId | null
  onStory: (id: ProjectId) => void
}

export default function Contact({ lastProject, onStory }: Props) {
  const [cat, setCat] = useState(false)
  const portrait = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!cat) return
    portrait.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
    const timer = setTimeout(() => setCat(false), 10000)
    return () => clearTimeout(timer)
  }, [cat])
  return (
    <section id="contact" className="call" aria-labelledby="contact-heading">
      <div className="wrap call__body">
        <div className="holo" ref={portrait} aria-hidden>
          <div className="holo__figure">
            <TextPortrait cat={cat} />
          </div>
          <span className="holo__beam" />
          <span className="holo__base" />
        </div>

        <div className="call__copy">
          <h2 id="contact-heading"><SignalText>Let’s talk</SignalText></h2>
          <p>Hiring, building something, or just want to talk backend? Cyberpunk arguments also welcome.</p>
          <Terminal onCat={() => setCat(true)} />
          {cat && <button className="restore" onClick={() => setCat(false)}>Restore Bilal’s portrait</button>}
          {lastProject ? (
            <button className="return-link" onClick={() => onStory(lastProject)}>
              Revisit {PROJECTS.find((p) => p.id === lastProject)?.name}’s engineering story <ArrowUpRight size={18} />
            </button>
          ) : <a className="return-link" href="#projects">Explore my projects <ArrowUp size={18} /></a>}
        </div>
      </div>

      <footer className="wrap">
        <p>
          © 2026 Bilal Umar. Workshop photos from <a href="https://awsseneca.com/">AWS Seneca</a>. Apartment window by{' '}
          <a href="https://commons.wikimedia.org/wiki/File:Living_room_in_an_apartment_building_in_Toronto_at_night_(27715627622).jpg">
            VV Nincic
          </a>{' '}
          (CC BY 2.0, cropped). Spadina at night by{' '}
          <a href="https://commons.wikimedia.org/wiki/File:Chinatown_-_Spadina_(2204725719).jpg">松林 L</a> (CC BY 2.0,
          cropped and darkened). Toronto skyline by{' '}
          <a href="https://commons.wikimedia.org/w/index.php?curid=174480273">TheWxResearcher</a> (CC0). A fan-made,
          unofficial nod to Cyberpunk 2077, which belongs to CD PROJEKT RED.
        </p>
        <a href="#hero">
          Back to top <ArrowUp size={18} aria-hidden />
        </a>
      </footer>
    </section>
  )
}
