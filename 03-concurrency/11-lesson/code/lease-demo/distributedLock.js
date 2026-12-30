import { randomUUID } from 'node:crypto'
import { performance } from 'node:perf_hooks'
import { redis } from './redisClient.js'

const release = `
  if redis.call('GET', KEYS[1]) == ARGV[1] then
    return redis.call('DEL', KEYS[1])
  end
  return 0
`
const renew = `
  if redis.call('GET', KEYS[1]) == ARGV[1] then
    return redis.call('PEXPIRE', KEYS[1], ARGV[2])
  end
  return 0
`

export async function acquireLock(key, ttl = 5000) {
  const token = randomUUID()
  const start = performance.now()
  const ok = await redis.set(key, token, { NX: true, PX: ttl })
  if (ok !== 'OK') return null
  const lock = { key, token, ttl, until: start + ttl }
  if (performance.now() >= lock.until) {
    await releaseLock(lock)
    return null
  }
  return lock
}

export function releaseLock({ key, token }) {
  return redis.eval(release, {
    keys: [key], arguments: [token]
  })
}

export async function renewLock(lock) {
  const start = performance.now()
  if (start >= lock.until) return false
  const ok = await redis.eval(renew, {
    keys: [lock.key],
    arguments: [lock.token, String(lock.ttl)]
  })
  if (ok !== 1 || performance.now() >= start + lock.ttl) {
    return false
  }
  lock.until = start + lock.ttl
  return true
}
