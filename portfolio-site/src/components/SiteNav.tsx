import { useEffect, useRef, useState } from 'react'
import { Activity, ArrowUpRight, Menu, X } from 'lucide-react'
import { PROFILE } from '../content/profile'

const LINKS = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'leadership', label: 'Community' },
  { id: 'offgrid', label: 'Off the clock' },
  { id: 'contact', label: 'Contact' },
]

const WATCHED = ['hero', ...LINKS.map((l) => l.id)]

export default function SiteNav({ still, onToggle }: { still: boolean; onToggle?: () => void }) {
  const [here, setHere] = useState('hero')
  const [open, setOpen] = useState(false)
  const bar = useRef<HTMLElement>(null)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let io: IntersectionObserver
    const observe = () => {
      io?.disconnect()
      const top = Math.round(innerHeight * 0.36)
      io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && setHere(e.target.id)),
        { rootMargin: `-${top}px 0px -${innerHeight - top - 1}px 0px` },
      )
      WATCHED.forEach((id) => {
        const el = document.getElementById(id)
        if (el) io.observe(el)
      })
    }
    observe()
    window.addEventListener('resize', observe)
    return () => {
      io.disconnect()
      window.removeEventListener('resize', observe)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    const onPointer = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  return (
    <header ref={bar} className="site-nav" data-solid={here !== 'hero' || open || undefined}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}>
      <div className="site-nav__inner">
        <a className="site-nav__me" href="#hero">
          <svg aria-hidden viewBox="0 0 46 38" width="37" height="32">
            <path transform="translate(4) skewX(-10)" fill="currentColor" fillRule="evenodd"
              d="M14 2H34L40 8V25L36 30H34L40 36H33L29 32H16L12 36H5L11 30H8L5 26V10ZM13 9 10 13V19H35V11L33 9ZM11 23V26H17L15 23ZM28 26H34V23H30ZM18 5V7H29V5Z" />
          </svg>
          <span>{PROFILE.name}</span>
        </a>
        <span className="site-nav__role">Software engineer · Toronto</span>
        <button
          ref={button}
          type="button"
          className="site-nav__menu"
          aria-expanded={open}
          aria-controls="site-links"
          onClick={() => setOpen(!open)}
        >
          Menu {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
        </button>
        <nav id="site-links" data-open={open || undefined}>
          <ul>
            {LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  aria-current={here === l.id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="site-nav__resume">
              <a href="/assets/Bilal_Umar_Resume_SWE.pdf" target="_blank" rel="noopener"
                onClick={() => setOpen(false)}>Resume <ArrowUpRight size={18} aria-hidden /></a>
            </li>
          </ul>
        </nav>
        <button type="button" className="motion-setting" disabled={!onToggle}
          aria-pressed={!still} aria-label="Motion" onClick={onToggle}>
          <Activity size={18} aria-hidden />
          Motion {onToggle ? (still ? 'off' : 'on') : 'off (OS)'}
        </button>
      </div>
    </header>
  )
}
