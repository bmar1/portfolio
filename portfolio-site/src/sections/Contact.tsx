import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, Download, PhoneCall, TramFront } from 'lucide-react'
import { GITHUB_PROFILE_URL, LINKEDIN_PROFILE_URL } from '../constants/social'
import { CONTACT, PROFILE } from '../content/profile'
import TextPortrait from '../components/TextPortrait'
import '../styles/call.css'
import '../styles/holocall.css'

const wave = Array.from({ length: 99 }, (_, n) => {
  const height = 1 + Math.round(19 * Math.abs(Math.sin(n * .15) * Math.cos(n * 1.25)))
  return 'M' + (4 + n * 4) + ' ' + (22 - height) + 'v' + (2 * height)
}).join('')

export default function Contact() {
  const [status, setStatus] = useState('Copy')
  const reset = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(reset.current), [])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email)
      setStatus('Copied')
    } catch {
      const address = document.getElementById('call-address')
      if (address) window.getSelection()?.selectAllChildren(address)
      setStatus('Selected')
    }
    window.clearTimeout(reset.current)
    reset.current = window.setTimeout(() => setStatus('Copy'), 2500)
  }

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

  return (
    <section id="contact" className="call" aria-labelledby="contact-heading">
      <img className="call__street" src="/assets/express/alley.webp" loading="lazy" alt="" />
      <div className="wrap call__body">
        <div className="call__copy">
          <h2 id="contact-heading">Let’s talk</h2>
          <div className="call__email">
            <a href={'mailto:' + CONTACT.email} id="call-address">{CONTACT.email}</a>
            <button type="button" aria-label="Copy email address" onClick={copy}>
              {status === 'Copied' ? <Check size={17} aria-hidden /> : <Copy size={17} aria-hidden />}
              <span aria-live="polite">{status}</span>
            </button>
          </div>
          <div className="call__links">
            <a href={LINKEDIN_PROFILE_URL} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight size={18} aria-hidden />
            </a>
            <a href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={18} aria-hidden />
            </a>
            <a href="/assets/Bilal_Umar_Resume_SWE.pdf" download="Bilal_Umar_SWE_Resume.pdf">
              Resume PDF <Download size={17} aria-hidden />
            </a>
          </div>
        </div>
        <div className="holo" ref={portrait} aria-hidden>
          <div className="holo__bar">
            <PhoneCall size={19} /> Holocall
            <span className="holo__route"><TramFront size={16} />501 Queen</span>
          </div>
          <div className="holo__screen">
            <div className="holo__figure">
              <TextPortrait cat={false} />
            <svg className="holo__marks" viewBox="0 0 400 360" preserveAspectRatio="none" fill="none">
              <path d="M42 15H15V43M358 15H385V43M15 267V295H42M358 295H385V267" />
              <path d="M11 138H17M11 148H17M11 158H24M11 168H17M11 178H17M389 138H383M389 148H383M389 158H376M389 168H383M389 178H383" />
            </svg>
              <svg className="holo__wave" viewBox="0 0 400 44" preserveAspectRatio="none">
                <path d={wave} />
              </svg>
            </div>
          </div>
          <div className="holo__lower"><strong>{PROFILE.name}</strong></div>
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
