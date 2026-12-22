import { useEffect } from 'react'

const fromHash = (ids: readonly string[]) => {
  const id = decodeURIComponent(window.location.hash.slice(1))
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

/** The browser looks for the hash before React has mounted, so look again. */
export function useInitialHash() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return
    const land = () => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
    land()
    let live = true
    document.fonts.ready.then(() => live && land())
    return () => {
      live = false
    }
  }, [])
}
