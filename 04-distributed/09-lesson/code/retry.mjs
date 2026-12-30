import { createServer } from 'node:http'
import { once } from 'node:events'
import { setTimeout as sleep } from 'node:timers/promises'
import { performance } from 'node:perf_hooks'
import assert from 'node:assert/strict'

const mode = process.argv[2] ?? 'recover'
const plan = {
  recover: [503, 503, 200], deny: [403], busy: [429],
  slow: [200, 200], outage: [503, 503, 503]
}[mode]
if (!Array.isArray(plan)) throw Error('Unknown lab mode')
let calls = 0
const server = createServer(async (req, res) => {
  const i = calls++
  const status = plan[i] ?? 500
  if (mode === 'slow' && i === 0) await sleep(450)
  if (res.destroyed) return
  if (status === 429) res.setHeader('Retry-After', '2')
  res.writeHead(status, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify({ status, messages: status === 200 ? ['Hello'] : [] }))
})
server.listen(0, '127.0.0.1')
await once(server, 'listening')
const url = 'http://127.0.0.1:' + server.address().port + '/chat/202'

function retryAfter(value) {
  if (!value) return 0
  if (/^\d+$/.test(value)) return 1000 * Number(value)
  const date = Date.parse(value)
  return Number.isFinite(date) ? Math.max(0, date - Date.now()) : 0
}

async function readChat(random = Math.random) {
  const deadline = performance.now() + 1000
  const remaining = () => Math.floor(deadline - performance.now())
  for (let attempt = 1; attempt <= 3; attempt++) {
    const limit = Math.min(250, remaining())
    if (limit < 50) return 'deadline'
    const signal = AbortSignal.timeout(limit)
    let floor = 0
    try {
      const res = await fetch(url, { signal })
      const text = await res.text()
      console.log('Attempt', attempt, 'HTTP', res.status)
      if (remaining() <= 0) return 'deadline'
      if (res.ok) return JSON.parse(text).messages
      if (![429, 502, 503, 504].includes(res.status)) {
        return 'stop ' + res.status
      }
      floor = retryAfter(res.headers.get('Retry-After'))
    } catch (err) {
      if (!signal.aborted) throw err
      console.log('Attempt', attempt, 'timed out')
    }
    if (attempt === 3) return 'attempt limit'
    const cap = Math.min(400, 100 * 2 ** (attempt - 1))
    const delay = floor + Math.floor(random() * cap)
    if (delay + 50 > remaining()) return 'deadline'
    console.log('Wait', delay, 'ms')
    await sleep(delay)
  }
}

try {
  const result = await readChat(() => 0.5)
  console.log('Result', result, '· server calls', calls)
  assert.deepEqual(result, {
    recover: ['Hello'], deny: 'stop 403', busy: 'deadline',
    slow: ['Hello'], outage: 'attempt limit'
  }[mode])
  assert.equal(calls, plan.length)
} finally {
  server.close()
  server.closeAllConnections()
}
