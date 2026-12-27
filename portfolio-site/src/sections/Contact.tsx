import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, MessageSquareText, PhoneCall, TramFront } from 'lucide-react'
import type { ProjectId } from '../content/journey'
import { PROJECTS } from '../content/projects'
import { CONTACT, PROFILE } from '../content/profile'
import Terminal from '../components/Terminal'
import TextPortrait from '../components/TextPortrait'
import '../styles/call.css'
import '../styles/holocall.css'

// Each line of dialogue gets its own short pattern on the receiver.
const WAVES = [0, 1, 2].map(phase => Array.from({ length: 99 }, (_, n) => {
  const height = 1 + Math.round(19 * Math.abs(Math.sin(n * .15 + phase) * Math.cos(n * 1.25 + phase)))
  return `M${4 + n * 4} ${22 - height}v${2 * height}`
}).join(''))

interface Props {
  lastProject: ProjectId | null
  onStory: (id: ProjectId) => void
}

export default function Contact({ lastProject, onStory }: Props) {
  const [cat, setCat] = useState(false)
  const [message, setMessage] = useState(false)
  const [topic, setTopic] = useState(0)
  const project = PROJECTS.find((p) => p.id === lastProject)?.name
  const topics = [
    { subject: 'I’m hiring for summer 2027.', reply: 'What’s the team working on?' },
    {
      subject: `How did you build ${project ?? 'Nest'}?`,
      reply: lastProject === 'plated' ? 'Plated checks stored prices first.' : 'Nest checks rental sites in parallel.',
    },
    { subject: 'Just saying hi.', reply: 'Got a favorite spot in Night City?' },
  ]

  const portrait = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const frame = portrait.current!
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.3) return
      observer.disconnect()
      if (!frame.closest('[data-still]')) frame.dataset.acquire = ''
    }, { threshold: 0.3 })
    observer.observe(frame)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!cat) return
    portrait.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
    const timer = setTimeout(() => setCat(false), 10000)
    return () => clearTimeout(timer)
  }, [cat])

  return (
    <section id="contact" className="call" aria-labelledby="contact-heading">
      <img className="call__street" src="/assets/express/alley.webp" loading="lazy" alt="" />
      <div className="wrap call__body">
        <div className="call__title">
          <span>{CONTACT.availability.text}</span>
          <h2 id="contact-heading">Let’s talk</h2>
          <p className="call__reply" aria-live="polite" aria-atomic="true">
            <b>Bilal</b> {topics[topic].reply}
          </p>
        </div>

        <div className="holo" ref={portrait}>
          <div className="holo__bar">
            {message ? <MessageSquareText size={19} aria-hidden /> : <PhoneCall size={19} aria-hidden />}
            {message ? 'Message' : 'Holocall'}
            <span className="holo__route"><TramFront size={16} aria-hidden />501 Queen</span>
          </div>
          <div className="holo__screen" id="call-portrait">
            {message ? (
              <p>I’m Bilal. I build backends in Toronto. Send me a note about a role, a project, or your favorite spot in Night City.</p>
            ) : (
              <div className="holo__figure" data-cat={cat || undefined} aria-hidden>
                <TextPortrait cat={cat} />
                <svg className="holo__marks" viewBox="0 0 400 360" preserveAspectRatio="none" fill="none">
                  <path d="M42 15H15V43M358 15H385V43M15 267V295H42M358 295H385V267" />
                  <path d="M11 138H17M11 148H17M11 158H24M11 168H17M11 178H17M389 138H383M389 148H383M389 158H376M389 168H383M389 178H383" />
                </svg>
                <svg key={topic} className="holo__wave" viewBox="0 0 400 44" preserveAspectRatio="none">
                  <path d={WAVES[topic]} />
                </svg>
              </div>
            )}
          </div>
          <div className="holo__lower">
            <strong>{cat ? 'The landlord' : PROFILE.name}</strong>
            {cat ? (
              <button className="restore" onClick={() => setCat(false)}>Restore Bilal’s portrait</button>
            ) : (
              <button type="button" aria-controls="call-portrait" onClick={() => setMessage(!message)}>
                {message ? 'Show holocall' : 'Read as text'}
              </button>
            )}
          </div>
        </div>

        <div className="call__copy">
          <Terminal subjects={topics.map(item => item.subject)} choice={topic} onChoice={setTopic}
            onCat={() => { setMessage(false); setCat(true) }} />
          {lastProject ? (
            <button className="return-link" onClick={() => onStory(lastProject)}>
              Revisit {project}’s engineering story <ArrowUpRight size={18} aria-hidden />
            </button>
          ) : <a className="return-link" href="#projects">Explore my projects <ArrowUp size={18} aria-hidden /></a>}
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
