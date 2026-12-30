const { performance } = require('node:perf_hooks')
const { setTimeout: wait } = require('node:timers/promises')

function rank() {
  let total = 0
  for (let i = 0; i < 5000000; i++) total += Math.sqrt(i)
  return total
}

async function run() {
  const start = performance.now()
  await wait(100) // stand-in for a remote read
  const ready = performance.now()
  const score = rank()
  const end = performance.now()
  console.table({
    waitMs: ready - start,
    rankMs: end - ready,
    totalMs: end - start,
    score
  })
}
run().catch(console.error)
