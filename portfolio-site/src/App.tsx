import { useEffect, useRef, useState } from 'react'
import SiteNav from './components/SiteNav'
import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Hero, { type City } from './sections/Hero'
import Leadership from './sections/Leadership'
import OffGrid from './sections/OffGrid'
import Projects, { ProjectStory } from './sections/Projects'
import type { ProjectId } from './content/journey'
import { useMotionSetting } from './utils/useMotionSetting'
import { useInitialHash } from './utils/useHash'
import './styles/express.css'
import './styles/plaza.css'
import './styles/japantown.css'

export default function App() {
  useInitialHash()
  const [still, toggle] = useMotionSetting()
  const [city, setCity] = useState<City>('City Center')
  const [lastProject, remember] = useState<ProjectId | null>(null)
  const [story, setStory] = useState<ProjectId | null>(() => history.state?.story ?? null)
  const storyTrigger = useRef<HTMLElement | null>(null)

  // A story is one history entry, so Back dismisses it before changing stops.
  const openStory = (id: ProjectId) => {
    storyTrigger.current = document.activeElement as HTMLElement
    history.pushState({ story: id }, '')
    setStory(id)
  }
  useEffect(() => {
    const sync = () => {
      const next = history.state?.story ?? null
      setStory(next)
      // Chromium restores the fragment's focus *after* closing the dialog.
      // Reapply native focus return once the browser finishes traversal.
      if (story && !next) {
        requestAnimationFrame(() => storyTrigger.current?.focus({ preventScroll: true }))
      }
    }
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [story])

  return (
    <div className="nc" data-still={still || undefined}>
      <a className="skip" href="#experience">
        Skip to experience
      </a>
      <SiteNav still={still} onToggle={toggle} />
      <main>
        <Hero still={still} city={city} onCity={setCity} />
        <Experience still={still} city={city} />
        <Projects city={city} onExplore={remember} onStory={openStory} />
        <Leadership still={still} />
        <OffGrid />
        <Contact lastProject={lastProject} onStory={openStory} />
      </main>
      {story && <ProjectStory id={story} onClose={() => history.back()} />}
    </div>
  )
}
