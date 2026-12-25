import { useEffect, useRef } from 'react'

/** A brief left-to-right lock-on. The real string stays intact for selection,
 * search and speech; only the decorative readout is split into cells. */
export default function SignalText({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const label = ref.current!
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .5) return
      observer.disconnect()
      if (!label.closest('[data-still]')) label.dataset.form = ''
    }, { threshold: .5 })
    observer.observe(label)
    const clear = () => label.removeAttribute('data-form')
    label.addEventListener('animationcancel', clear)
    return () => {
      observer.disconnect()
      label.removeEventListener('animationcancel', clear)
    }
  }, [])

  return (
    <span className="signal" ref={ref}>
      <span onAnimationEnd={() => ref.current?.removeAttribute('data-form')}>{children}</span>
      <span className="signal__cells" aria-hidden>
        {Array.from(children, (letter, i) => (
          <i key={i} data-letter={letter} data-code={letter === ' ' ? '' : '01/×+░'[(letter.charCodeAt(0) + i) % 6]}
            style={{ animationDelay: `${i * 320 / (children.length - 1)}ms` }} />
        ))}
      </span>
    </span>
  )
}
