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

export const ROLES: Role[] = [
  {
    id: 'infotech',
    org: 'Infotech',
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
    summary: 'Rebuilt a ministry ticketing platform in .NET and React for 120+ Ministry of Finance users.',
    points: [
      'Migrated 22 backend configuration screens, 80% of the platform, off the old workflows.',
      'Owned an agentic workflow that pulled the migration in by 2 weeks.',
      'Designed an Azure DevOps extension that cut PR review effort by 37%.',
    ],
    outcomes: [
      { value: '22', label: 'screens migrated, 80% of the platform' },
      { value: '2 weeks', label: 'ahead on the migration' },
      { value: '37%', label: 'less PR review effort' },
    ],
    tech: ['React', 'ASP.NET', '.NET', 'Azure DevOps'],
  },
  {
    id: 'sikh-sparks',
    org: 'Sikh Sparks',
    title: 'Software Engineer Intern',
    dates: 'Summer 2026',
    trim: 'magenta',
    summary: 'Built the posting and inbox tools 100+ organizations use to stay in touch.',
    points: [
      'Cut publishing from 4+ minutes to under 30 seconds with a Spring Boot adapter over 3+ social APIs.',
      'Pulled 200+ daily messages into one inbox with Meta webhooks and comment polling.',
      'Locked org data behind Spring Security and JWTs, with separate admin and staff access.',
    ],
    outcomes: [
      { value: '100+', label: 'organizations' },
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
