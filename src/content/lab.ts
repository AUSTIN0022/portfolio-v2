/**
 * Content for the v2 site's pages, taken from the résumé and the existing
 * case-study copy. One place to edit the facts both lab pages print.
 */

export const LINKS = {
  email: 'hi.austinmakasare@gmail.com',
  cal: 'https://cal.com/austinmakasare',
  github: 'https://github.com/AUSTIN0022',
  linkedin: 'https://www.linkedin.com/in/austin-makasare/',
  resume: '/austin-makasare-resume.pdf',
  /** Add a handle (e.g. 'https://x.com/yourname') to show X/Twitter in Contact. */
  twitter: '' as string,
}

export const IMPACT = [
  { n: '10,000', label: 'concurrent candidates in a production load test of Qaselo, with 0 server-side drops' },
  { n: '~80%', label: 'lower idle cost — about $46 a month against $206 always-on' },
  { n: '2×', label: 'faster releases — push to live cut from about 20 to about 10 minutes' },
  { n: '0', label: 'duplicate charges, with idempotent payment webhooks' },
]

export type LabProject = {
  id: 'quizbuzz' | 'smartformflow' | 'prsentinel'
  n: string
  name: string
  /** An earlier product name, for the page title so old searches still match. */
  formerly?: string
  kind: string
  years: string
  summary: string
  outcomes: { n: string; label: string }[]
  stack: string[]
  href: string | null
  cta: string
  /** Public source, shown on the case-study cover. */
  repo?: string
}

/** Each project's page colour, on the front page and on its case-study cover. */
export const TONE: Record<LabProject['id'], 'blue' | 'signal' | 'butter'> = {
  quizbuzz: 'blue',
  prsentinel: 'signal',
  smartformflow: 'butter',
}

export const PROJECTS: LabProject[] = [
  {
    id: 'quizbuzz',
    n: '01',
    name: 'Qaselo',
    formerly: 'QuizBuzz',
    kind: 'Real-time · Multi-tenant · Infra',
    years: '2025 – Present',
    summary:
      'A multi-tenant SaaS for live, proctored exams and quiz contests — payments, WebSockets, queues and auto-scaling infrastructure, built as its sole engineer, from the first diagram to the load test.',
    outcomes: [
      { n: '10,000', label: 'concurrent, load-tested' },
      { n: '74 ms', label: 'p95 answer save' },
      { n: '$46', label: 'a month at idle' },
    ],
    stack: ['Node.js', 'TypeScript', 'Socket.IO', 'BullMQ', 'Redis', 'PostgreSQL', 'AWS', 'Terraform', 'k6', 'Next.js', 'Razorpay'],
    href: '/quizbuzz',
    cta: 'Read the case study',
  },
  {
    id: 'prsentinel',
    n: '02',
    name: 'PR Sentinel',
    kind: 'AI agents · GitHub App · Parked',
    years: '2026',
    summary:
      'An AI pull-request reviewer, built as a GitHub App: a planner runs specialised agents in two parallel waves with 12 scoped, read-only tools, a reflection pass filters false positives, and line comments go back to the PR. Parked: review quality wasn’t good enough.',
    outcomes: [
      { n: '11', label: 'specialised agents, in parallel waves' },
      { n: '12×', label: 'fewer GitHub API calls per review' },
      { n: '7 → 72', label: 'tests' },
    ],
    stack: ['Node.js', 'TypeScript', 'Express', 'BullMQ', 'Redis', 'PostgreSQL', 'Prisma', 'Next.js', 'Vercel AI SDK'],
    href: '/prsentinel',
    cta: 'Read the case study',
    repo: 'https://github.com/AUSTIN0022/PR-Sentinel',
  },
  {
    id: 'smartformflow',
    n: '03',
    name: 'SmartFormFlow',
    kind: 'SaaS · Payments · Async',
    years: 'Mar – Jul 2026',
    summary:
      'A multi-tenant event platform, built solo for a paying client, that replaced paper, spreadsheets and manual payments — registrations, verified payments, certificates and reminders, run by background workers.',
    outcomes: [
      { n: '−35%', label: 'manual reconciliation' },
      { n: '−40%', label: 'organiser follow-up' },
      { n: '0', label: 'duplicate-charge incidents' },
    ],
    stack: ['Node.js', 'TypeScript', 'Express', 'BullMQ', 'Prisma', 'PostgreSQL', 'Next.js', 'Razorpay', 'Docker'],
    href: '/smartformflow',
    cta: 'Read the case study',
  },
]

export const EXPERIENCE = [
  {
    role: 'Software Engineer',
    org: 'YSM Infosolution',
    where: 'Nashik, India · Hybrid',
    when: 'Jan 2025 — Present',
    points: [
      { k: '10,000', t: 'concurrent candidates in a production load test of Qaselo, a live exam platform I build as its sole engineer — Socket.IO with a Redis adapter behind ALB sticky sessions.' },
      { k: '~80%', t: 'lower idle cost: about $46 a month against $206 always-on, with a go-live that takes about 10 minutes from one Terraform switch.' },
      { k: 'hours → min', t: 'to investigate payment and subscription issues, with a Next.js ops console; also the learner portal, gradebook and certificates.' },
      { k: '0', t: 'duplicate charges — signature-verified Razorpay webhooks, deduplicated by event id and reconciled hourly.' },
      { k: '~10 min', t: 'push to live, down from about 20, after cutting the CI image from 4.7 GB to 508 MB.' },
    ],
  },
]

export const EDUCATION = [
  { what: 'MSc Computer Science', where: 'KK Wagh Education Society, SPPU', when: '2024 — 2026', note: 'CGPA 8.91' },
  { what: 'BSc Computer Science', where: 'KK Wagh Education Society, SPPU', when: '2021 — 2024', note: 'CGPA 8.0' },
]

export const PRINCIPLES = [
  { t: 'Reliability over features.', d: 'A feature that fails silently is worse than one that never shipped.' },
  { t: 'Design for failure.', d: 'Networks partition, disks fill, processes die — every system assumes the worst path.' },
  { t: 'Idempotency is non-negotiable.', d: 'An operation is safe to run twice, or it does not ship.' },
  { t: 'Observability by default.', d: 'Logs, metrics and traces ship with the feature, not after the incident.' },
  { t: 'Simple scales.', d: 'The most scalable system is the one you can still reason about at 3am.' },
]

export const STACK = [
  ['Languages', 'TypeScript, JavaScript, SQL'],
  ['Backend', 'Node.js, Express, REST APIs, Socket.IO, Zod'],
  ['Data', 'PostgreSQL, Prisma, Redis'],
  ['Async and distributed', 'BullMQ, Redis pub/sub, event-driven design, idempotency'],
  ['Cloud and DevOps', 'AWS (EC2, ALB, ASG, ElastiCache), Terraform, Docker, GitHub Actions, CloudWatch'],
  ['Practices', 'Load testing with k6, infrastructure as code, CI/CD on every merge, alerting before users notice, system design'],
  ['Frontend', 'Next.js, React, Tailwind CSS, Framer Motion'],
]
