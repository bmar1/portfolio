import { useState } from 'react'
import SiteNav from './components/SiteNav'
import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Hero, { type City } from './sections/Hero'
import Leadership from './sections/Leadership'
import OffGrid from './sections/OffGrid'
import Projects from './sections/Projects'
import { useMotionSetting } from './utils/useMotionSetting'
import { useInitialHash } from './utils/useHash'
import './styles/express.css'

export default function App() {
  useInitialHash()
  const [still, toggle] = useMotionSetting()
  const [city, setCity] = useState<City>('City Center')

  return (
    <div className="nc" data-still={still || undefined}>
      <a className="skip" href="#experience">
        Skip to experience
      </a>
      <SiteNav still={still} onToggle={toggle} />
      <main>
        <Hero still={still} city={city} onCity={setCity} />
        <Experience still={still} city={city} />
        <Projects />
        <Leadership />
        <OffGrid />
        <Contact />
      </main>
    </div>
  )
}
