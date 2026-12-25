import { useEffect, useState } from 'react'
import { prefersReducedMotion } from './motion'

const KEY = '501:still'

export function useMotionSetting() {
  const [system, setSystem] = useState(prefersReducedMotion)
  const [paused, setPaused] = useState(() => {
    try { return localStorage.getItem(KEY) === 'yes' } catch { return false }
  })

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setSystem(media.matches)
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  const toggle = () => {
    setPaused(!paused)
    try { localStorage.setItem(KEY, paused ? 'no' : 'yes') } catch { /* Session only */ }
  }
  return [system || paused, system ? undefined : toggle] as const
}
