import assert from 'node:assert/strict'

// One process, an explicit clock in milliseconds and one token per send.
function limiter(capacity, perSecond) {
  const buckets = new Map()
  return function take(user, now) {
    const last = buckets.get(user) ?? { tokens: capacity, time: now }
    const time = Math.max(now, last.time)
    const credit = (time - last.time) * perSecond / 1000
    let tokens = Math.min(capacity, last.tokens + credit)
    const allowed = tokens >= 1
    if (allowed) tokens -= 1
    buckets.set(user, { tokens, time })
    const waitMs = allowed ? 0 : Math.ceil(1000 * (1 - tokens) / perSecond)
    return { allowed, tokens, waitMs }
  }
}

const take = limiter(3, 2)
const trace = [
  ['alice', 0], ['alice', 0], ['alice', 0], ['alice', 0],
  ['bob', 0], ['alice', 250], ['alice', 500], ['alice', 5000]
]
const rows = trace.map(([user, ms]) => ({ user, ms, ...take(user, ms) }))
console.table(rows)
assert.deepEqual(rows.map(r => r.allowed),
  [true, true, true, false, true, false, true, true])
assert.equal(rows[5].waitMs, 250)
assert.equal(rows[7].tokens, 2)
console.log('All bucket checks passed')
