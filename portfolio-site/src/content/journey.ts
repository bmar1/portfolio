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
  /** Ownership and the numbers that came with it. */
  standout?: string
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
      'I rebuilt a ministry ticketing platform in .NET and React, moving 22 backend screens for 120+ Ministry of Finance users.',
    standout:
      'I owned the pace of that migration. An agentic workflow with repair loops pulled the schedule in by 2 weeks, and an Azure DevOps extension I designed cut PR review effort by 37%.',
    tech: 'ASP.NET / React / Azure DevOps',
    link: { project: 'nest', label: 'More APIs in Nest' },
  },
  {
    id: 'sikh-sparks',
    district: 'Watson',
    story:
      'I built the posting and inbox tools 100+ organizations use, hiding 3+ social APIs behind one Spring Boot service.',
    standout:
      'Publishing dropped from 4+ minutes to under 30 seconds. I also pulled 200+ daily messages into one inbox, and locked each organization’s data behind Spring Security and JWTs.',
    tech: 'Spring Boot / Meta APIs',
    link: { project: 'plated', label: 'Same idea in Plated' },
  },
  {
    id: 'liza-bilal',
    district: 'Heywood',
    story:
      'I shipped a client site on AWS, then built the internal reporting API behind it.',
    standout:
      'The site reached 200+ users. I cut initial load time by 22%, and the reporting API saved 2+ hours of admin work every week.',
    tech: 'Express / AWS',
    link: { project: 'plated', label: 'More AWS in Plated' },
  },
]

export interface Board {
  id: ProjectId
  headline: string
  story: string
  standout: string
  tech: string
  shot: string
  source: string
  steps: { name: string; text: string }[]
}

export const BOARDS: Board[] = [
  {
    id: 'nest',
    headline: 'One search for Toronto apartments.',
    story: 'I built one rental search that checks the listing sites for you, then ranks what comes back.',
    standout:
      '150+ searches returned in under 30 seconds, with 140+ ranked listings each time. RabbitMQ and GKE workers keep one slow site from holding up the rest.',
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
    story: 'I built a meal planner that pulls recipes, nutrition, and prices into one grocery list.',
    standout:
      '100+ people use it across 400+ recipes from 3 APIs. Tests cover 86% of the code, and deploys go out through Docker on AWS.',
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
