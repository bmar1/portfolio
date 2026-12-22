import { ArrowUp } from 'lucide-react'
import Terminal from '../components/Terminal'
import TextPortrait from '../components/TextPortrait'
import '../styles/call.css'

export default function Contact() {
  return (
    <section id="contact" className="call" aria-labelledby="contact-heading">
      <div className="wrap call__body">
        <div className="holo" aria-hidden>
          <div className="holo__figure">
            <TextPortrait />
          </div>
          <span className="holo__beam" />
          <span className="holo__base" />
        </div>

        <div className="call__copy">
          <h2 id="contact-heading">Let’s talk</h2>
          <p>Hiring, building something, or just want to talk backend? Cyberpunk arguments also welcome.</p>
          <Terminal />
        </div>
      </div>

      <footer className="wrap">
        <p>
          © 2026 Bilal Umar. Workshop photos from <a href="https://awsseneca.com/">AWS Seneca</a>. Apartment window by{' '}
          <a href="https://commons.wikimedia.org/wiki/File:Living_room_in_an_apartment_building_in_Toronto_at_night_(27715627622).jpg">
            VV Nincic
          </a>{' '}
          (CC BY 2.0, cropped). Spadina at night by{' '}
          <a href="https://commons.wikimedia.org/wiki/File:Chinatown_-_Spadina_(2204725719).jpg">松林 L</a> (CC BY 2.0,
          cropped and darkened). Toronto skyline by{' '}
          <a href="https://commons.wikimedia.org/w/index.php?curid=174480273">TheWxResearcher</a> (CC0). A fan-made,
          unofficial nod to Cyberpunk 2077, which belongs to CD PROJEKT RED.
        </p>
        <a href="#hero">
          Back to top <ArrowUp size={18} aria-hidden />
        </a>
      </footer>
    </section>
  )
}
