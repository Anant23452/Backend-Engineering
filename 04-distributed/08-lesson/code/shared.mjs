import { createClient } from 'redis'
import { readFile } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import assert from 'node:assert/strict'

const script = await readFile(new URL('./take.lua', import.meta.url), 'utf8')
const url = process.env.REDIS_URL ?? 'redis://127.0.0.1:6379'
const clients = [createClient({ url }), createClient({ url })]
const prefix = 'course:' + randomUUID() + ':chat:'
for (const c of clients) c.on('error', e => console.error(e.message))
try {
  await Promise.all(clients.map(c => c.connect()))
  function send(user, i) {
    return clients[i % 2].eval(script, {
      keys: [prefix + user], arguments: ['3', '0.1']
    })
  }
  const rows = await Promise.all(
    Array.from({ length: 10 }, (_, i) => send('alice', i))
  )
  const total = rows.reduce((n, row) => n + row[0], 0)
  console.log('Alice accepted', total, 'of', rows.length)
  assert.equal(total, 3)
  const [ok] = await send('bob', 0)
  assert.equal(ok, 1)
  console.log('Bob accepted', ok)
} finally {
  await Promise.allSettled(clients.filter(c => c.isOpen).map(c => c.quit()))
}
