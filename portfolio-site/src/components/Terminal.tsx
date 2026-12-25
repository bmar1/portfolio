import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Check, Copy } from 'lucide-react'
import {
  GITHUB_PROFILE_URL,
  GITHUB_USERNAME,
  LINKEDIN_PROFILE_URL,
  LINKEDIN_USERNAME,
} from '../constants/social'
import { CONTACT } from '../content/profile'
import { jumpTo, parseCommand, resolveSector } from '../utils/commands'

const RESUME = '/assets/Bilal_Umar_Resume_SWE.pdf'
const SUGGESTED = ['help', 'email', 'resume', 'cat']

const PLACES: Record<string, string> = { community: 'leadership', stack: 'projects', skills: 'projects' }

interface Entry {
  id: number
  command: string
  reply: ReactNode
}

const mail = <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>

/** What to print, and anything the command should also do. */
function run(raw: string, onCat: () => void): { reply: ReactNode; act?: () => void } {
  const { name, args } = parseCommand(raw)
  const open = (url: string) => () => window.open(url, '_blank', 'noopener')

  switch (name) {
    case 'help':
    case 'ls':
      return {
        reply: 'email, linkedin, github, resume, whoami, cat, clear. Section names work too, like "projects".',
      }
    case 'email':
    case 'mail':
      return { reply: <>Opening a message to {mail}</>, act: () => window.location.assign(`mailto:${CONTACT.email}`) }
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

export default function Terminal({ onCat }: { onCat: () => void }) {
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
    const { reply, act } = run(command, onCat)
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
      setCopied('blocked')
    }
    window.setTimeout(() => setCopied(null), 2500)
  }

  return (
    <div className="term">
      <p className="term__line" aria-hidden>
        <b>$</b> contact bilal
      </p>
      <p className="term__line">{CONTACT.availability.text}</p>
      <ul className="term__links">
        <li className="term__email">
          <span>email</span>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <button type="button" onClick={copy}>
            {copied === 'yes' ? <Check size={17} aria-hidden /> : <Copy size={17} aria-hidden />}
            <span aria-live="polite">
              {copied === 'yes' ? 'Copied' : copied === 'blocked' ? 'Select it instead' : 'Copy'}
            </span>
          </button>
        </li>
        <li>
          <span>linkedin</span>
          <a href={LINKEDIN_PROFILE_URL} target="_blank" rel="noopener noreferrer">
            in/{LINKEDIN_USERNAME}
          </a>
        </li>
        <li>
          <span>github</span>
          <a href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer">
            @{GITHUB_USERNAME}
          </a>
        </li>
        <li>
          <span>resume</span>
          <a href={RESUME} download="Bilal_Umar_SWE_Resume.pdf">
            Download PDF
          </a>
        </li>
      </ul>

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
          placeholder="type something, it works"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="go"
        />
      </form>
      <p className="term__try">
        or tap one:
        {SUGGESTED.map((s) => (
          <button key={s} type="button" onClick={() => submit(s)}>
            {s}
          </button>
        ))}
      </p>
    </div>
  )
}
