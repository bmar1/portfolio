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
  { name: 'Timmy', src: '/assets/express/off-timmy.webp', thumb: '/assets/express/off-timmy-small.webp',
    alt: 'Timmy, my white cat, burying his face in my palm', position: '50% 100%',
    title: 'Meet my landlord.', line: 'Timmy takes rent in catnip. When he wants a cuddle, he buries his head in my hand. He goes headfirst into his pillow, too.' },
  { name: 'Gym', src: '/assets/express/off-gym.webp', thumb: '/assets/express/off-gym-small.webp',
    alt: 'My gym mirror selfie in headphones and a black and red shirt', position: '50% 0%',
    title: 'One more rep.', line: 'I like finding out I’m stronger than I thought. Recruiting taught me that, too. I didn’t know how far I’d go until it got hard.' },
  { name: 'KBBQ', src: '/assets/express/off-kbbq.webp', thumb: '/assets/express/off-kbbq-small.webp',
    alt: 'Someone turning meat on the tabletop grill at Korean barbecue', position: '65% 45%',
    title: 'Pass the tongs.', line: 'If my family asks where I want to eat, I’m voting for KBBQ. If we’re getting noodles, it’s a toss-up between pho and ramen.' },
  { name: 'Games', src: '/assets/express/off-games.webp', thumb: '/assets/express/off-games-small.webp',
    alt: 'My three gaming monitors glowing above a red-lit desk', position: '76% 50%',
    title: 'One more game.', line: 'Lately I’ve been hooked on Expedition 33. I still play League, too. You can probably guess how I feel about Cyberpunk.' },
  { name: 'Lake', src: '/assets/express/off-lake.webp', thumb: '/assets/express/off-lake-small.webp',
    alt: 'Me smiling by the water on a sunny day at the lake', position: '50% 50%',
    title: 'A little quiet.', line: 'Sometimes all I want is a quiet walk and time to think. Put me behind a slow walker, though, and suddenly I’m in a hurry.' },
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
              <img src={photo.src} alt={photo.alt} style={{ objectPosition: photo.position }} loading="lazy" />
            </div>
            <figcaption aria-live="polite">
              <h3>{photo.title}</h3>
              <p>{photo.line}</p>
            </figcaption>
          </figure>
          <div className="personal__roll" role="group" aria-label="Life outside engineering">
            {photos.map((item, i) => (
              <button key={item.src} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)}>
                <img src={item.thumb} alt="" loading="lazy" style={{ objectPosition: item.position }} />
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div className="after-hours__notes">
          <div className="day-off">
            <p>I like my days off slow and my walks fast.</p>
            <p>A good day off involves a little rotting. I’ll scroll through Reels, play a few games and sometimes film a couple of videos myself.</p>
            <p>I like getting to the gym and spending time with my family. Sometimes the quiet moments are my favourite part.</p>
          </div>
          <div className="engineering">
            <a className="engineering__handle" href={instagram} target="_blank" rel="noopener noreferrer" aria-label="@bilalu.exe on Instagram">
              <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <rect x="2" y="2" width="20" height="20" rx="6" />
                <circle cx="12" cy="12" r="4.5" /><circle cx="18" cy="6" r=".6" />
              </svg>
              @bilalu.exe <ArrowUpRight size={22} aria-hidden />
            </a>
            <p>I like helping people get unstuck. I share what helped me land four internships and how I test what I build.</p>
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
