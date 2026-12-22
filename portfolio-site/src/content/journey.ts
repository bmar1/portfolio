/**
 * Copy for the main site's Night City presentation. Names, dates, links, and
 * numbers stay in experience.ts, projects.ts, and leadership.ts, which the lab
 * routes share. This file only adds what the main page says around them.
 */

export type ProjectId = 'nest' | 'plated'

export interface Stop {
  /** Matches Role.id */
  id: string
  district: string
  story: string
  initiative?: { title: string; text: string }
  tech?: string
  link?: { project: ProjectId; label: string }
}

export const STOPS: Stop[] = [
  {
    id: 'infotech',
    district: 'Westbrook',
    story: 'I start in Winter 2027. More once I’m there.',
  },
  {
    id: 'ops',
    district: 'City Center',
    story:
      'I helped move a ministry ticketing system off a locked-in vendor platform. I built REST endpoints and the forms people file their tickets with.',
    initiative: {
      title: 'Desk reservations & AI agents',
      text: 'This one was my own initiative. I built a desk booking tool, and worked out how far AI coding agents could take me within the ministry’s rules.',
    },
    tech: 'ASP.NET / React',
    link: { project: 'nest', label: 'More APIs in Nest' },
  },
  {
    id: 'sikh-sparks',
    district: 'Watson',
    story:
      'Every social platform has its own API and its own quirks. I wrote the Spring Boot layer that hides them, then pulled everyone’s messages into one inbox.',
    tech: 'Spring Boot / Meta APIs',
    link: { project: 'plated', label: 'Same idea in Plated' },
  },
  {
    id: 'liza-bilal',
    district: 'Heywood',
    story:
      'I shipped a client site on AWS and got it loading faster. I also built a small reporting API so nobody had to put those reports together by hand.',
    tech: 'Express / AWS',
    link: { project: 'plated', label: 'More AWS in Plated' },
  },
]

export interface Board {
  id: ProjectId
  headline: string
  story: string
  tech: string
  shot: string
  source: string
  steps: { name: string; text: string }[]
}

export const BOARDS: Board[] = [
  {
    id: 'nest',
    headline: 'One search for Toronto apartments.',
    story: 'Apartment hunting meant checking the same sites over and over. So I built one search that checks them for you.',
    tech: 'Spring Boot / RabbitMQ / PostgreSQL',
    shot: '/assets/express/nest-ui.webp',
    source: 'https://github.com/bmar1/nest',
    steps: [
      {
        name: 'Search',
        text: 'Your search becomes one job per listing site. Jobs only go out after the database commits, so no worker grabs one that isn’t there yet.',
      },
      {
        name: 'Collect',
        text: 'RabbitMQ hands each site to its own worker. If one site fails, the others keep going.',
      },
      {
        name: 'Rank',
        text: 'Once every site has reported back, listings get scored on what you said matters most.',
      },
    ],
  },
  {
    id: 'plated',
    headline: 'A week of meals, one grocery list.',
    story: 'I was a student on a budget, watching people struggle to plan meals and actually cook them. So I built this.',
    tech: 'Spring Boot / Docker / AWS',
    shot: '/assets/express/plated-ui.webp',
    source: 'https://github.com/bmar1/Plated',
    steps: [
      {
        name: 'Fetch',
        text: 'Recipes come from three different APIs, and each one describes a recipe its own way.',
      },
      {
        name: 'Translate',
        text: 'A small adapter per API turns all of that into one recipe format.',
      },
      {
        name: 'Plan',
        text: 'The planner only ever sees that one format, so it never cares where a recipe came from.',
      },
    ],
  },
]

export interface Moment {
  name: string
  /** full: words on the photo. left / right: where the photo sits. finale: the group photo. */
  layout: 'full' | 'left' | 'right' | 'finale'
  title: string
  text: string
  src: string
  alt: string
  width: number
  height: number
  focus?: string
}

/** AWS 101, October 28, 2026. Photos from awsseneca.com. */
export const REEL: Moment[] = [
  {
    name: 'Start',
    layout: 'full',
    title: 'Community',
    text: 'I lead the AWS Student Builder Group at Seneca. This is AWS 101, our first workshop.',
    src: '/assets/express/reel-room.webp',
    alt: 'Students watching the AWS 101 presentation in the AI Lab',
    width: 1600,
    height: 1200,
    focus: '50% 70%',
  },
  {
    name: 'Welcome',
    layout: 'right',
    title: 'New to AWS? Start here.',
    text: 'It was up on the welcome slide. You didn’t need any cloud experience to walk in.',
    src: '/assets/express/crew-welcome.webp',
    alt: 'A Student Builder introducing the room before the first AWS deployment',
    width: 900,
    height: 676,
    focus: '42% 50%',
  },
  {
    name: 'Talk',
    layout: 'left',
    title: 'Pass the mic',
    text: 'It takes a team. Student Builders get up and teach the rest of the room.',
    src: '/assets/express/reel-mic.webp',
    alt: 'A Student Builder presenting at AWS 101 with a microphone',
    width: 1000,
    height: 1500,
    focus: '50% 22%',
  },
  {
    name: 'Lab',
    layout: 'full',
    title: 'Laptops out',
    text: 'Then everyone got to work on putting a real site live.',
    src: '/assets/express/crew-lab.webp',
    alt: 'Three Student Builders in the AI Lab during AWS 101',
    width: 1300,
    height: 732,
    focus: '45% 60%',
  },
  {
    name: 'Kahoot',
    layout: 'full',
    title: 'And a Kahoot',
    text: 'AWS trivia, up on the big screen.',
    src: '/assets/express/reel-kahoot.webp',
    alt: 'Students celebrating after the AWS 101 Kahoot',
    width: 2000,
    height: 1587,
    focus: '50% 40%',
  },
  {
    name: 'Everyone',
    layout: 'finale',
    title: 'This is why I do it',
    text: 'Our first workshop, and the people who made it one.',
    src: '/assets/express/reel-everyone.webp',
    alt: 'AWS Student Builder Group members together after the AWS 101 workshop',
    width: 2200,
    height: 1650,
  },
]

export interface Spot {
  id: 'workshop' | 'kahoot' | 'group'
  name: string
  text: string
  src: string
  alt: string
}

/** Things to tap in the group photo. Counts are from the Meetup page, December 2026. */
export const SPOTS: Spot[] = [
  {
    id: 'workshop',
    name: 'The workshop',
    text: 'October 28, on campus. We went through the core AWS services, then worked toward a live site. 60 people signed up on Meetup.',
    src: '/assets/express/reel-room.webp',
    alt: 'Students watching the AWS 101 presentation in the AI Lab',
  },
  {
    id: 'kahoot',
    name: 'The Kahoot',
    text: 'AWS trivia. A good way to find out who was paying attention.',
    src: '/assets/express/reel-kahoot.webp',
    alt: 'Students celebrating after the AWS 101 Kahoot',
  },
  {
    id: 'group',
    name: 'The group',
    text: 'We launched online in September with 18 people. By December there were 93 of us on Meetup.',
    src: '/assets/express/crew-lab.webp',
    alt: 'Three Student Builders in the AI Lab during AWS 101',
  },
]

export const GDG_NOTE =
  'I was president of Google Developer Groups at Seneca. We ran hands-on workshops, and I learned that one clear session beats three rushed ones.'
