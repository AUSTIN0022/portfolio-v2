/**
 * Stage captions and the request path for the Qaselo architecture film
 * (content/journeys.ts).
 */

export type Stage = {
  key: string
  index: string
  title: string
  subtitle: string
  why?: string
  focus: { x: number; y: number; scale: number }
  active: string[] | 'ALL'
}

export const STAGES: Stage[] = [
  {
    key: 'intro',
    index: '01',
    title: 'You are looking at Qaselo',
    subtitle: 'Every contest begins as a single entity. Everything else grows out of it.',
    focus: { x: 800, y: 350, scale: 2.6 },
    active: ['org', 'contest'],
  },
  {
    key: 'register',
    index: '02',
    title: 'A participant joins',
    subtitle: 'Registration is paid and verified before a single question is served.',
    why: 'Money clears via the Razorpay webhook before any compute is spent — no free load on the system.',
    focus: { x: 1030, y: 380, scale: 1.5 },
    active: ['contest', 'questionBank', 'payment', 'participant'],
  },
  {
    key: 'live',
    index: '03',
    title: 'The doors open',
    subtitle: 'In the load test, 10,000 candidates connect to one room, on one synchronized clock.',
    why: 'Redis holds the shared live state, so a socket survives across any server instance.',
    focus: { x: 700, y: 650, scale: 1.7 },
    active: ['participant', 'gateway', 'liveq', 'redis'],
  },
  {
    key: 'submit',
    index: '04',
    title: 'An answer is submitted',
    subtitle: 'It locks idempotently, then hands off to a background queue.',
    why: 'Nothing is written to the database on the live answer path; heavy work runs async on BullMQ.',
    focus: { x: 1050, y: 800, scale: 1.7 },
    active: ['gateway', 'submission', 'bullmq', 'worker', 'redis'],
  },
  {
    key: 'infra',
    index: '05',
    title: 'The system holds',
    subtitle: 'Redis keeps the live state and every job; Postgres makes the result durable.',
    focus: { x: 620, y: 820, scale: 1.6 },
    active: ['redis', 'bullmq', 'worker', 'postgres'],
  },
  {
    key: 'results',
    index: '06',
    title: 'Results, automatically',
    subtitle: 'One worker fans out: score, leaderboard, certificate, and messaging — per participant.',
    focus: { x: 1350, y: 560, scale: 1.4 },
    active: ['worker', 'leaderboard', 'certificate', 'analytics', 'messaging'],
  },
  {
    key: 'whole',
    index: '07',
    title: 'That’s the whole system.',
    subtitle: 'Payments, real-time, queues, workers, infrastructure — assembled in front of you.',
    focus: { x: 940, y: 540, scale: 0.8 },
    active: 'ALL',
  },
]

export const REQUEST_PATH = ['payment', 'participant', 'gateway', 'submission', 'bullmq', 'worker', 'certificate']
export const REQUEST_LABELS = [
  'registration paid ✓',
  'websocket opened',
  'answer submitted',
  'queued for evaluation',
  'worker scoring…',
  'certificate issued ✓',
]
