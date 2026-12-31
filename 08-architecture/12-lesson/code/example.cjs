function handle(x) {
  if (x.saved !== true) return 'storage'
  if (x.pending === 0) return 'caught-up'
  if (x.workerUp !== true) return 'worker'
  return x.oldestSec >= 30 ? 'lag' : 'in-flight'
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Fast API, stopped worker",
    {
      "saved": true,
      "pending": 2,
      "workerUp": false,
      "oldestSec": 35
    },
    "worker"
  ],
  [
    "Failed write",
    {
      "saved": false,
      "pending": 1,
      "workerUp": false,
      "oldestSec": 38
    },
    "storage"
  ],
  [
    "Caught up",
    {
      "saved": true,
      "pending": 0,
      "workerUp": true,
      "oldestSec": 0
    },
    "caught-up"
  ],
  [
    "Slow processing",
    {
      "saved": true,
      "pending": 3,
      "workerUp": true,
      "oldestSec": 30
    },
    "lag"
  ],
  [
    "Just queued",
    {
      "saved": true,
      "pending": 1,
      "workerUp": true,
      "oldestSec": 29
    },
    "in-flight"
  ],
  [
    "Idle worker down",
    {
      "saved": true,
      "pending": 0,
      "workerUp": false,
      "oldestSec": 0
    },
    "caught-up"
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
