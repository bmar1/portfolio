export type ProjectId = 'nest' | 'plated'

export const STOPS = [
  { id: 'infotech', district: 'Westbrook' },
  { id: 'ops', district: 'City Center' },
  { id: 'sikh-sparks', district: 'Watson' },
  { id: 'liza-bilal', district: 'Heywood' },
]

export interface Board {
  id: ProjectId
  headline: string
  story: string
  shot: string
  source: string
  proof: number
}

export const BOARDS: Board[] = [
  {
    id: 'nest',
    headline: 'One search for Toronto rentals.',
    story: 'I built Nest to check multiple listing sites and rank apartments by budget, space and amenities.',
    shot: '/assets/express/nest-ui.webp',
    source: 'https://github.com/bmar1/nest',
    proof: 1,
  },
  {
    id: 'plated',
    headline: 'A week of meals, one grocery list.',
    story: 'I built Plated to turn a meal plan into a shopping list with grocery prices for each ingredient.',
    shot: '/assets/express/plated-ui.webp',
    source: 'https://github.com/bmar1/Plated',
    proof: 0,
  },
]

// The last frame is also the cover. The first five shots are requested only on replay.
export const REEL = [
  {
    name: 'Room', file: 'reel-room', duration: 3600,
    cue: '60 registrations', target: [62, 65],
    alt: 'Students watching AWS 101 in the AI Lab',
    room: 'October 28, 2026. Our first in-person AWS workshop at Seneca.',
    behind: '60 people registered on Meetup. We planned the session for newcomers.',
  },
  {
    name: 'Welcome', file: 'crew-welcome', duration: 4000,
    cue: 'Beginner track', target: [27, 26],
    alt: 'A Student Builder welcoming the room',
    room: '“New to AWS? Start here.” That was our opening slide.',
    behind: 'We started with the core AWS services so nobody needed prior cloud experience.',
  },
  {
    name: 'Mic', file: 'reel-mic', duration: 3600,
    cue: 'Speaker lineup', target: [48, 36],
    alt: 'A Student Builder speaking into a microphone',
    room: 'Student Builders took turns at the mic.',
    behind: 'My job as organizer was to bring the team together and plan the sessions.',
  },
  {
    name: 'Lab', file: 'crew-lab', duration: 3200,
    cue: 'First deployment', target: [65, 31],
    alt: 'Three Student Builders during the lab',
    room: 'Laptops out. Time to deploy a website.',
    behind: 'We built the lab around one goal: get a real site online.',
  },
  {
    name: 'Kahoot', file: 'reel-kahoot', duration: 3200,
    cue: 'Knowledge check', target: [50, 25],
    alt: 'Students celebrating after AWS trivia',
    room: 'We finished with AWS trivia on the big screen.',
    behind: 'Kahoot gave us a quick way to check what people remembered.',
  },
  {
    name: 'Everyone', file: 'crew-everyone', duration: 4000,
    cue: '18 → 93 members', target: [69, 28],
    alt: 'The AWS Student Builder Group together after AWS 101',
    room: 'AWS 101 at Seneca. The people who made our first workshop happen.',
    behind: 'We launched online with 18 people in September. By December, 93 had joined on Meetup.',
  },
]
