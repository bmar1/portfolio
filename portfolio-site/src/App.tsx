import SiteNav from './components/SiteNav'
import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Hero from './sections/Hero'
import Leadership from './sections/Leadership'
import OffGrid from './sections/OffGrid'
import Projects from './sections/Projects'
import { useInitialHash } from './utils/useHash'
import './styles/express.css'

export default function App() {
  useInitialHash()

  return (
    <div className="nc">
      <a className="skip" href="#experience">
        Skip to experience
      </a>
      <SiteNav />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Leadership />
        <OffGrid />
        <Contact />
      </main>
    </div>
  )
}
