import { redis } from './redisClient.js'
import { acquireLock, releaseLock, renewLock }
  from './distributedLock.js'
import { setTimeout as wait } from 'node:timers/promises'

const key = 'demo:lock:room:101_202'
await redis.connect()
try {
  const first = await acquireLock(key)
  if (!first) throw Error('Room busy. Try again later.')
  try {
    console.log('Server 1 acquired')
    const other = await acquireLock(key)
    if (other) {
      await releaseLock(other)
      throw Error('First lease expired during this test')
    }
    console.log('Server 2 must wait')
    await wait(100)
    if (!await renewLock(first)) throw Error('Lease lost')
    console.log('Server 1 renewed')
  } finally {
    console.log('Released', await releaseLock(first))
  }
} finally {
  await redis.quit()
}
