import { readFile, writeFile, rename } from 'node:fs/promises'
import { setTimeout as wait } from 'node:timers/promises'
import { randomUUID } from 'node:crypto'

// Run one command at a time in an empty lab directory.
const path = './devtinder-lab.json'
const [action, key = 'msg-17', text = 'Hello Bob'] = process.argv.slice(2)
let db
try {
  db = JSON.parse(await readFile(path, 'utf8'))
} catch (err) {
  if (err.code !== 'ENOENT') throw err
  db = { messages: [], jobs: [], inbox: [] }
}
async function commit() {
  await writeFile(path + '.tmp', JSON.stringify(db, null, 2))
  await rename(path + '.tmp', path)
}

if (action === 'send') {
  const prior = db.messages.find(m => m.key === key && m.sender === 'alice')
  if (prior && prior.text !== text) {
    console.log('409 · same key, different text')
  } else if (prior) {
    console.log('Replay · original message', prior.id)
  } else {
    const id = randomUUID()
    db.messages.push({ id, key, sender: 'alice', room: '101_202', text })
    db.jobs.push({ id, recipient: 'bob', state: 'pending' })
    await commit()
    console.log('201 · saved', id, '· notification pending')
  }
} else if (action === 'work') {
  const job = db.jobs.find(j => j.state === 'pending')
  if (!job) {
    console.log('No pending work')
  } else {
    await wait(200)
    if (!db.inbox.includes(job.id)) {
      db.inbox.push(job.id)
      await commit()
      console.log('Created inbox entry')
    } else {
      console.log('Already delivered · skip duplicate')
    }
    if (process.env.CRASH === '1') {
      console.log('Simulated crash before acknowledgement')
      process.exit(1)
    }
    job.state = 'done'
    await commit()
    console.log('Job done')
  }
} else if (action === 'status') {
  console.table({
    messages: db.messages.length,
    pending: db.jobs.filter(j => j.state === 'pending').length,
    inboxEntries: db.inbox.length
  })
} else {
  console.log('Use send, work or status')
}
