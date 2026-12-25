export type Trim = 'yellow' | 'magenta' | 'cyan'

export interface Role {
  id: string
  org: string
  team?: string
  title: string
  dates: string
  active?: boolean
  upcoming?: boolean
  /** Square company mark shown as a badge on the floor. */
  logo?: string
  trim: Trim
  summary: string
  points: string[]
  outcomes: { value: string; label: string }[]
  tech: string[]
}

export const MIGRATION = { screens: 22, users: '120+', weeks: 2 }

export const ROLES: Role[] = [
  {
    id: 'infotech',
    org: 'Infotech Research',
    title: 'Software Engineer Intern',
    dates: 'Incoming Winter 2027',
    upcoming: true,
    logo: '/assets/logo-infotech.png',
    trim: 'cyan',
    summary: 'Incoming Software Engineer Intern. Details land here once the work starts.',
    points: [
      "Starting Winter '27. Scope is still being finalized on their end.",
    ],
    outcomes: [],
    tech: [],
  },
  {
    id: 'ops',
    org: 'Ontario Public Service',
    team: 'MPBSDP, Cluster Applications Branch',
    title: 'Software Engineer Intern',
    dates: 'Fall 2026',
    active: true,
    logo: '/assets/logo-ontario.png',
    trim: 'yellow',
    summary: `Migrated ${MIGRATION.screens} configuration screens for a ticketing system used by ${MIGRATION.users} Ministry of Finance staff.`,
    points: [
      `Migrated ${MIGRATION.screens} backend configuration screens to .NET and React.`,
      `Automated checks and repair loops helped me finish the migration ${MIGRATION.weeks} weeks early.`,
      'I designed an Azure DevOps extension that summarized pull requests and let reviewers ask Copilot about the changes.',
    ],
    outcomes: [
      { value: String(MIGRATION.screens), label: 'configuration screens migrated' },
      { value: `${MIGRATION.weeks} weeks`, label: 'ahead on the migration' },
      { value: MIGRATION.users, label: 'Ministry of Finance users' },
    ],
    tech: ['React', 'ASP.NET', '.NET', 'Azure DevOps'],
  },
  {
    id: 'sikh-sparks',
    org: 'Sikh Sparks',
    title: 'Software Engineer Intern',
    dates: 'Summer 2026',
    trim: 'magenta',
    summary: 'Built publishing and inbox tools for a platform targeting 100+ organizations.',
    points: [
      'Cut publishing from 4+ minutes to under 30 seconds with a Spring Boot adapter over 3+ social APIs.',
      'Pulled 200+ daily messages into one inbox with Meta webhooks and comment polling.',
      'Locked org data behind Spring Security and JWTs, with separate admin and staff access.',
    ],
    outcomes: [
      { value: '100+', label: 'organizations targeted' },
      { value: '<30s', label: 'to publish a post' },
      { value: '200+', label: 'messages a day, one inbox' },
    ],
    tech: ['Spring Boot', 'Meta APIs', 'Spring Security', 'JWT'],
  },
  {
    id: 'liza-bilal',
    org: 'Liza Bilal Enterprise Inc.',
    title: 'Software Engineer',
    dates: 'Dec 2025 – Apr 2026',
    trim: 'cyan',
    summary: 'A client-facing site on AWS, plus the internal tooling behind it.',
    points: [
      'Designed and shipped a client site on AWS with a React frontend.',
      'Profiled and optimized static assets with compression, lazy loading, and minification.',
      'Built an Express.js reporting API that replaced a manual process.',
    ],
    outcomes: [
      { value: '200+', label: 'users' },
      { value: '22%', label: 'faster initial load' },
      { value: '2+ hrs', label: 'saved every week' },
    ],
    tech: ['React', 'AWS', 'Express.js'],
  },
]
