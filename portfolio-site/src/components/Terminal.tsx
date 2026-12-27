import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { ArrowUpRight, Check, ChevronRight, Copy, CornerDownLeft, Download, Mail } from 'lucide-react'
import {
  GITHUB_PROFILE_URL,
  GITHUB_USERNAME,
  LINKEDIN_PROFILE_URL,
  LINKEDIN_USERNAME,
} from '../constants/social'
import { CONTACT } from '../content/profile'
import { jumpTo, parseCommand, resolveSector } from '../utils/commands'

const RESUME = '/assets/Bilal_Umar_Resume_SWE.pdf'
const SUGGESTED = ['help', 'email', 'resume', '501', 'cat']

const PLACES: Record<string, string> = { community: 'leadership', stack: 'projects', skills: 'projects' }

interface Entry {
  id: number
  command: string
  reply: ReactNode
}

/** What to print, and anything the command should also do. */
function run(raw: string, onCat: () => void, compose: string): { reply: ReactNode; act?: () => void } {
  const { name, args } = parseCommand(raw)
  const open = (url: string) => () => window.open(url, '_blank', 'noopener')
  const mail = <a href={compose}>{CONTACT.email}</a>

  switch (name) {
    case 'help':
    case 'ls':
      return {
        reply: 'email, linkedin, github, resume, whoami, 501, cat, clear. Section names work too, like "projects".',
      }
    case 'email':
    case 'mail':
      return { reply: <>Opening a message to {mail}</>, act: () => window.location.assign(compose) }
    case 'linkedin':
      return { reply: `Opening in/${LINKEDIN_USERNAME}`, act: open(LINKEDIN_PROFILE_URL) }
    case 'github':
    case 'git':
      return { reply: `Opening @${GITHUB_USERNAME}`, act: open(GITHUB_PROFILE_URL) }
    case 'resume':
    case 'cv':
      return { reply: 'Opening the PDF', act: open(RESUME) }
    case 'whoami':
      return { reply: 'You? No idea yet. Email me and fix that.' }
    case 'cat':
      return { reply: args.length ? `${args[0]}: the cat is sitting on it` : 'He runs the household. I just pay rent.', act: onCat }
    case '501':
      return {
        reply: <>501 Queen, last car home. <a href="#hero">Night City</a> → <a href="#experience">Districts</a> → <a href="#projects">Spadina</a> → <a href="#leadership">Seneca</a></>,
      }
    case 'sudo':
      return args[0] === 'hire' ? { reply: <>Permission granted. {mail}</> } : { reply: 'Nice try.' }
    case 'exit':
      return { reply: 'You can check out any time you like.' }
  }

  const place = resolveSector(PLACES[name] ?? name)
  if (place) return { reply: `Going to ${name}`, act: () => jumpTo(place.target === 'skills' ? resolveSector('projects')! : place) }
  return { reply: `${name}: command not found. Try "help".` }
}

interface Props {
  onCat: () => void
  subjects: string[]
  choice: number
  onChoice: (choice: number) => void
}

export default function Terminal({ onCat, subjects, choice, onChoice }: Props) {
  const compose = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subjects[choice])}`

  const [log, setLog] = useState<Entry[]>([])
  const [value, setValue] = useState('')
  const [copied, setCopied] = useState<'yes' | 'blocked' | null>(null)
  const next = useRef(0)
  const past = useRef<string[]>([])
  const cursor = useRef(0)

  const submit = (raw: string) => {
    const command = raw.trim()
    setValue('')
    if (!command) return
    past.current.push(command)
    cursor.current = past.current.length
    if (command.toLowerCase() === 'clear') {
      setLog([])
      return
    }
    const { reply, act } = run(command, onCat, compose)
    // Only the last few stay, so the terminal never pushes the page around.
    const entry = { id: next.current++, command, reply }
    setLog((entries) => [...entries, entry].slice(-3))
    act?.()
  }

  const recall = (step: number) => {
    cursor.current = Math.min(past.current.length, Math.max(0, cursor.current + step))
    setValue(past.current[cursor.current] ?? '')
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email)
      setCopied('yes')
    } catch {
      const selection = window.getSelection()
      const address = document.getElementById('call-address')
      if (address && selection) selection.selectAllChildren(address)
      setCopied('blocked')
    }
    window.setTimeout(() => setCopied(null), 2500)
  }

  return (
    <div className="term">
      <fieldset className="term__topics">
        <legend>Choose a subject, then email me</legend>
        {subjects.map((subject, index) => (
          <button type="button" key={index} aria-pressed={index === choice} onClick={() => onChoice(index)}>
            <ChevronRight size={20} aria-hidden />
            {subject}
          </button>
        ))}
      </fieldset>
      <div className="term__email">
        <a href={compose} id="call-address">
          <Mail size={21} aria-hidden />
          {CONTACT.email}
        </a>
        <button type="button" onClick={copy}>
          {copied === 'yes' ? <Check size={17} aria-hidden /> : <Copy size={17} aria-hidden />}
          <span aria-live="polite">
            {copied === 'yes' ? 'Copied' : copied === 'blocked' ? 'Selected' : 'Copy'}
          </span>
        </button>
      </div>
      <div className="term__links">
        <a href={LINKEDIN_PROFILE_URL} target="_blank" rel="noopener noreferrer">
          LinkedIn <ArrowUpRight size={17} aria-hidden />
        </a>
        <a href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer">
          GitHub <ArrowUpRight size={17} aria-hidden />
        </a>
        <a href={RESUME} download="Bilal_Umar_SWE_Resume.pdf">
          Resume PDF <Download size={17} aria-hidden />
        </a>
      </div>

      <div className="term__log" role="log" aria-label="Terminal output">
        {log.map((e) => (
          <div key={e.id}>
            <p className="term__line">
              <b>$</b> {e.command}
            </p>
            <p>{e.reply}</p>
          </div>
        ))}
      </div>

      <form
        className="term__prompt"
        onSubmit={(e: FormEvent) => {
          e.preventDefault()
          submit(value)
        }}
      >
        <label htmlFor="term-input">
          <b aria-hidden>$</b>
          <span className="sr-only">Type a command</span>
        </label>
        <input
          id="term-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
            e.preventDefault()
            recall(e.key === 'ArrowUp' ? -1 : 1)
          }}
          placeholder="Type a command"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="go"
        />
        <button type="submit" aria-label="Run command" disabled={!value.trim()}>
          <CornerDownLeft size={18} aria-hidden />
        </button>
      </form>
      <p className="term__try">
        Try
        {SUGGESTED.map((s) => (
          <button key={s} type="button" onClick={() => submit(s)}>
            {s}
          </button>
        ))}
      </p>
    </div>
  )
}
