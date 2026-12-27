import { useState } from 'react'
import { ArrowUpRight, Play } from 'lucide-react'
import Modal from '../components/Modal'
import SignalText from '../components/SignalText'
import '../styles/offclock.css'

const instagram = 'https://www.instagram.com/bilalu.exe/'
const reels = [
  { name: 'A week as an intern', cover: '/assets/express/intern-week.webp', movie: '/assets/express/intern-week.mp4',
    caption: 'The GO train, scrum, shawarma, AWS planning and filming after work.' },
  { name: 'Four internships', cover: '/assets/express/intern-rank.webp', movie: '/assets/express/intern-rank.mp4',
    caption: 'I rank the things I tried while applying for internships, from mass applications to building projects with users.' },
  { name: 'Did that save?', cover: '/assets/express/test-save.webp', movie: '/assets/express/test-save.mp4',
    caption: 'An API request times out, but the screen says “Saved.” I test the failure and give the user a way to retry.' },
]

const photos = [
  { name: 'Home', src: '/assets/express/off-cat.webp', alt: 'Bilal holding his white cat', position: '50% 41%',
    title: 'Meet my landlord.', line: 'He runs the household. I just pay rent.' },
  { name: 'Community', src: '/assets/express/reel-everyone.webp', alt: 'The AWS 101 workshop group at Seneca', position: '50% 55%',
    title: 'My Seneca crew.', line: 'I started AWS Student Builders at Seneca. This was our first in-person workshop together.' },
  { name: 'Gym', src: '/assets/express/off-gym.webp', alt: 'Barbell in a neon-lit gym', position: '50% 50%',
    title: 'At the gym.', line: 'Lifting heavy things, staying consistent and hitting my protein goals.' },
  { name: 'Trails', src: '/assets/express/off-trails.webp', alt: 'Forest trail overlooking city lights at dusk', position: '50% 50%',
    title: 'A break from screens.', line: 'A good trail gets me outside and away from my laptop.' },
  { name: 'Games', src: '/assets/express/alley.webp', alt: 'Neon signs above a Night City alley', position: '35% 50%',
    title: 'Back in Night City.', line: 'I play for the story and the strategy. You can probably tell which city stuck with me.' },
]

export default function OffGrid() {
  const [selected, setSelected] = useState(0)
  const [playing, setPlaying] = useState<typeof reels[number] | null>(null)
  const photo = photos[selected]

  return (
    <section id="offgrid" className="after-hours" aria-labelledby="offgrid-heading">
      <div className="wrap">
        <div className="personal">
          <h2 id="offgrid-heading"><SignalText>Off the clock</SignalText></h2>
          <figure>
            <div className="personal__print">
              <img key={photo.src} src={photo.src} alt={photo.alt} style={{ objectPosition: photo.position }} loading="lazy" />
            </div>
            <figcaption aria-live="polite">
              <h3>{photo.title}</h3>
              <p>{photo.line}</p>
            </figcaption>
          </figure>
          <div className="personal__roll" role="group" aria-label="Life outside engineering">
            {photos.map((item, i) => (
              <button key={item.src} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)}>
                <img src={item.src} alt="" loading="lazy" style={{ objectPosition: item.position }} />
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div className="engineering">
          <a className="engineering__handle" href={instagram} target="_blank" rel="noopener noreferrer" aria-label="@bilalu.exe on Instagram">
            <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <rect x="2" y="2" width="20" height="20" rx="6" />
              <circle cx="12" cy="12" r="4.5" /><circle cx="18" cy="6" r=".6" />
            </svg>
            @bilalu.exe <ArrowUpRight size={22} aria-hidden />
          </a>
          <p>On my engineering page, I share what helped me land four internships and how I build and test software.</p>
          <div className="engineering__films">
            {reels.map(reel => (
              <button key={reel.movie} type="button" onClick={() => setPlaying(reel)}
                aria-label={'Play ' + reel.name} aria-haspopup="dialog">
                <span><img src={reel.cover} loading="lazy" alt="" width={540} height={960} />
                  <Play size={17} fill="currentColor" aria-hidden /></span>
                {reel.name}
              </button>
            ))}
          </div>
        </div>
      </div>
      {playing && (
        <Modal className="engineering-film" label={playing.name} onClose={() => setPlaying(null)}>
          <video controls autoPlay playsInline muted poster={playing.cover} src={playing.movie} aria-label={playing.name} />
          <p>{playing.caption}</p>
          <a href={instagram} target="_blank" rel="noopener noreferrer">More on Instagram <ArrowUpRight size={16} aria-hidden /></a>
        </Modal>
      )}
    </section>
  )
}
