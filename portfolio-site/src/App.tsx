import SiteNav from './components/SiteNav'
import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Hero from './sections/Hero'
import Leadership from './sections/Leadership'
import OffGrid from './sections/OffGrid'
import Projects from './sections/Projects'
import { useMotionSetting } from './utils/useMotionSetting'
import { useInitialHash } from './utils/useHash'
import './styles/express.css'
import './styles/plaza.css'

export default function App() {
  useInitialHash()
  const [still, toggle] = useMotionSetting()

  return (
    <div className="nc" data-still={still || undefined}>
      <a className="skip" href="#experience">
        Skip to experience
      </a>
      <SiteNav still={still} onToggle={toggle} />
      <main>
        <Hero still={still} />
        <Experience still={still} city="City Center" />
        <Projects city="City Center" />
        <Leadership still={still} />
        <OffGrid />
        <Contact />
      </main>
    </div>
  )
}
