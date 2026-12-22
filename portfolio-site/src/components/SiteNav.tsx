import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { GITHUB_PROFILE_URL, GITHUB_USERNAME } from '../constants/social'
import { PROFILE } from '../content/profile'

const LINKS = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'leadership', label: 'Community' },
  { id: 'offgrid', label: 'Off the clock' },
  { id: 'contact', label: 'Contact' },
]

const WATCHED = ['hero', ...LINKS.map((l) => l.id)]

export default function SiteNav() {
  const [here, setHere] = useState('hero')
  const [open, setOpen] = useState(false)
  const bar = useRef<HTMLElement>(null)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setHere(e.target.id)),
      { rootMargin: '-45% 0px -54% 0px' },
    )
    WATCHED.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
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
    <header ref={bar} className="site-nav" data-solid={here !== 'hero' || open || undefined}>
      <div className="site-nav__inner">
        <a className="site-nav__me" href={GITHUB_PROFILE_URL}>
          <img src={PROFILE.photo} alt="" width={40} height={40} />
          <span>{GITHUB_USERNAME}</span>
        </a>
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
                {here === l.id && (
                  <motion.span
                    layoutId="here"
                    className="site-nav__here"
                    transition={{ type: 'spring', duration: 0.5, bounce: 0.15 }}
                    aria-hidden
                  />
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
