import type { Line } from './profile'

export interface Decision {
  choice: string
  reason: string
  draft?: boolean
}

export interface Project {
  id: string
  file: string
  name: string
  purpose: string
  contribution: string
  shot?: string
  alt?: string
  width?: number
  height?: number
  outcomes: { value: string; label: string }[]
  tech: string[]
  href?: string
  why: Line
  decisions: Decision[]
  learned: Line[]
  rebuild?: Line
  classified?: boolean
  draft?: boolean
}

// The 501 billboards share their links and metrics with the longer lab entries.
const nest = {
  id: 'nest', name: 'Nest', href: 'https://nest-one-eta.vercel.app/',
  headline: 'One search for Toronto rentals.',
  metric: { value: '140+', label: 'listings ranked per search' },
} as const

const plated = {
  id: 'plated', name: 'Plated', href: 'https://plated-app.online/',
  headline: 'A week of meals, one grocery list.',
  metric: { value: '100+', label: 'meal planners supported' },
} as const

export const BOARDS = [nest, plated] as const
export type ProjectId = typeof BOARDS[number]['id']

export const PROJECTS: Project[] = [
  {
    id: plated.id,
    file: '01',
    name: plated.name,
    purpose: 'Meal planning and grocery tracking, in one place.',
    contribution:
      'I built a Spring Boot backend combining recipes, grocery pricing and nutrition data for 100+ meal planners. I used Docker and GitHub Actions to deploy to AWS.',
    shot: '/assets/plated.png',
    alt: 'Plated meal selection dialog showing three recipe suggestions',
    width: 1245,
    height: 783,
    outcomes: [
      plated.metric,
      { value: '400+', label: 'recipes' },
      { value: '86%', label: 'test coverage' },
    ],
    tech: ['Java', 'Spring Boot', 'React', 'AWS EC2', 'RDS', 'CloudWatch', 'Docker', 'JUnit', 'Mockito'],
    href: plated.href,
    why: {
      text: 'I started Plated as a student on a budget. I kept seeing people get stuck on meal planning, from working out what to buy to actually cooking it, so I built it myself.',
    },
    decisions: [
      {
        choice: 'Make deploys boring',
        reason:
          'The hardest call was how to ship reliably. I wired Docker, CI/CD, and AWS so the same image runs locally and in production, with tests blocking bad releases.',
      },
      {
        choice: 'Look up each ingredient only when necessary',
        reason:
          'I check the plan’s price list before the database. If a stored price has expired, I request a fresh one. A failed refresh leaves the price unavailable rather than silently using an old value.',
      },
      {
        choice: 'Separate the data sources',
        reason:
          'TheMealDB supplied recipes and Walmart supplied grocery prices. The Nutritionix integration for nutrition data is now deprecated.',
      },
    ],
    learned: [
      { text: 'Mocking third-party APIs in JUnit/Mockito is what made 86% coverage realistic on an integration-heavy app.' },
    ],
    rebuild: {
      text: 'If I rebuilt it, I would document the deployment and adapter decisions properly, and keep shipping the features I already had on the roadmap.',
    },
  },
  {
    id: nest.id,
    file: '02',
    name: nest.name,
    purpose: 'Rental listings gathered and ranked in one search.',
    contribution:
      'I used RabbitMQ and GKE workers to collect rental listings in parallel. The API scores saved listings after collection and returns up to 20 matches.',
    shot: '/assets/nest.png',
    alt: 'Nest landing page with an apartment search action over a city view',
    width: 1754,
    height: 957,
    outcomes: [
      { value: '150+', label: 'successful searches' },
      nest.metric,
      { value: '<30s', label: 'observed time to results' },
    ],
    tech: ['React', 'Spring Boot', 'RabbitMQ', 'Docker', 'Kubernetes', 'GKE', 'Artifact Registry'],
    href: nest.href,
    why: {
      text: 'Apartment hunting meant checking the same sites over and over. I also wanted to build something with queues and workers myself.',
    },
    decisions: [
      {
        choice: 'RabbitMQ plus GKE workers',
        reason:
          'I chose a queue and worker pods on GKE so I could learn how work fans out, retries, and parallel throughput actually behave under load.',
      },
      {
        choice: 'Weighted ranking, not just aggregation',
        reason:
          'Listings are scored with a model I wrote: price, bedrooms, perks, and other factors each get a weight so results come back ordered, not random.',
      },
      {
        choice: 'Score once, even when two requests arrive together',
        reason:
          'One slow site can still delay the result. Once every source finishes or fails, the next results poll takes a database row lock. The API checks for existing scores before saving new ones and returning the top 20.',
      },
    ],
    learned: [
      { text: 'Distributed systems clicked once I watched a worker die mid-job and had to reason about what the queue should do next.' },
      { text: 'I had to be able to explain why an apartment scored high, so every weight needed a reason.' },
    ],
    rebuild: {
      text: 'If I rebuilt it, I would plug in more listing sources so every search returns fewer duplicates and higher-quality places.',
    },
  },
  {
    id: 'classified',
    file: '03',
    name: 'Classified',
    purpose: 'Next build. Currently in the lab.',
    contribution:
      "Something new is in progress. It'll land here when it's ready to be looked at.",
    outcomes: [{ value: 'WIP', label: 'status' }],
    tech: [],
    why: { text: 'Details stay classified until it ships.' },
    decisions: [],
    learned: [],
    classified: true,
  },
]
