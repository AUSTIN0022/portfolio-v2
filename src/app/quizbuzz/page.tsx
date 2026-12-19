'use client'

import { CasePage } from '@/components/CasePage'
import { ScaleSection } from '@/components/anatomy/scale/Scale'
import { QUIZBUZZ_JOURNEY } from '@/content/journeys'
import { QUIZBUZZ_DECISIONS } from '@/content/decisions'

/** /quizbuzz — the Qaselo deep-dive. The route keeps the old name: links already point at it. */
export default function QuizBuzzLab() {
  return (
    <CasePage
      id="quizbuzz"
      meta={[
        { k: 'Role', v: 'Sole engineer — architecture to load test' },
        { k: 'Name', v: 'Qaselo (qaselo.com), formerly QuizBuzz' },
        { k: 'Load test', v: '10,000 simulated candidates (k6) on production, 28 Nov 2026' },
        { k: 'Infra', v: 'AWS · Graviton t4g.medium · ALB · Auto Scaling · ElastiCache · Terraform' },
        { k: 'Also built', v: 'Learner portal, gradebook, certificates, payments, ambassador PWA, ops console, an offline BLE attendance prototype. AI question generation is rolling out.' },
      ]}
      notes={[
        { k: 'load test', n: '10,000', cap: 'simulated candidates in one room: 100% connected, 0 server-side drops, about 1M answers saved.' },
        { k: 'scale', n: '1 → 4', cap: 'instances behind the load balancer, pre-warmed before the peak, about 2,550 sockets each.' },
        { k: 'lock', n: '0', cap: 'answers scored twice. Every submission takes an idempotent Redis lock.' },
        { k: 'latency', n: '74 ms', cap: 'p95 to save an answer (p99 220 ms). 15+ BullMQ workers keep heavy work off the request path.' },
      ]}
      journey={QUIZBUZZ_JOURNEY}
      opener={{
        title: 'The life of one answer.',
        dek: 'One participant, one answer — followed from payment to certificate through every service it touches. Scroll to move the camera.',
      }}
      mechanism={<ScaleSection />}
      decisions={QUIZBUZZ_DECISIONS}
      next="prsentinel"
    />
  )
}
