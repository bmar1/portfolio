import { useEffect } from 'react'

function readHash() {
  try { return decodeURIComponent(window.location.hash.slice(1)) } catch { return '' }
}

/** Record a selection without making the browser scroll to a moving panel. */
export function selectHash(id: string) {
  if (readHash() !== id) history.pushState(null, '', `#${id}`)
}

const fromHash = (ids: readonly string[]) => {
  const id = readHash()
  return ids.includes(id) ? id : null
}

/**
 * Runs `onHit` when the address, or a link on the page, points at one of `ids`.
 * Clicks are watched too because following the same hash twice fires no
 * hashchange. Pass a stable `ids` array.
 */
export function useHashTarget<T extends string>(ids: readonly T[], onHit: (id: T) => void) {
  useEffect(() => {
    const onHash = () => {
      const id = fromHash(ids)
      if (id) onHit(id as T)
    }
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
      const link = (e.target as Element).closest?.('a[href^="#"]')
      const id = link?.getAttribute('href')?.slice(1)
      if (id && (ids as readonly string[]).includes(id)) onHit(id as T)
    }
    onHash()
    window.addEventListener('hashchange', onHash)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('hashchange', onHash)
      document.removeEventListener('click', onClick)
    }
  }, [ids, onHit])
}

// Start at the street sign on a billboard link, but put the keyboard on
// the selected ad. The sign and the two ads share a single arrival point.
function land(id: string, focus: boolean) {
  if (readHash() !== id || document.querySelector('dialog[open]')) return
  const target = document.getElementById(id)
  if (!target) return
  const anchor = target.closest('.market') ?? target
  anchor.scrollIntoView({ behavior: 'instant' })
  if (!focus) return
  const control = target.querySelector<HTMLElement>(':scope > h3 > button[aria-expanded]') ?? target
  if (control.tabIndex < 0) control.tabIndex = -1
  control.focus({ preventScroll: true })
}

/** The browser looks for the hash before React has mounted, so look again. */
export function useInitialHash() {
  useEffect(() => {
    const id = readHash()
    let frame = 0
    const navigate = () => {
      cancelAnimationFrame(frame)
      const destination = readHash()
      frame = requestAnimationFrame(() => {
        const target = document.getElementById(destination)
        // A command can focus the section synchronously. Don't pull someone
        // back to it if they have already tabbed to the first control.
        if (target !== document.activeElement && target?.contains(document.activeElement)) return
        land(destination, true)
      })
    }
    // Only correct late font reflow while the visitor hasn't moved on.
    const controller = new AbortController()
    if (id) {
      land(id, true)
      const position = scrollY
      document.fonts.ready.then(() => {
        if (!controller.signal.aborted && scrollY === position) land(id, false)
      })
    }
    window.addEventListener('hashchange', navigate, { signal: controller.signal })
    document.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
      const link = (event.target as Element).closest?.('a[href^="#"]')
      if (link && link.getAttribute('href') === location.hash) navigate()
    }, { signal: controller.signal })
    return () => {
      controller.abort()
      cancelAnimationFrame(frame)
    }
  }, [])
}
