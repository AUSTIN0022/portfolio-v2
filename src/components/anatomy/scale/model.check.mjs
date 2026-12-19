// Run: node src/components/anatomy/scale/model.check.mjs  (Node ≥ 22.18 reads the .ts directly)
import assert from 'node:assert/strict'
import { BAYS, PEAK, liveCount, poseAt, readoutOf, socketsOn } from './model.ts'

assert.equal(BAYS, 4)
assert.equal(PEAK, 10000)

const peak = poseAt(0.6)
assert.equal(Math.round(peak.crowd), 10000)
assert.equal(liveCount(peak), 4)
assert.equal(socketsOn(peak.crowd, liveCount(peak)), 2550)
assert.equal(readoutOf(0.6), '10,000 candidates · 4 × ~2,550 sockets')

for (const u of [0, 1]) {
  assert.equal(liveCount(poseAt(u)), 1)
  assert.equal(Math.round(poseAt(u).crowd), 0)
}
assert.equal(readoutOf(0), 'idle · 1 instance · ~$46/mo')
assert.equal(liveCount(poseAt(0.41)), 4) // "Go live" ends with every instance warm
assert.equal(readoutOf(1), 'go-idle · 1 instance')
console.log('scale model ok')
