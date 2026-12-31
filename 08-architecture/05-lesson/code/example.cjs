function handle(x) {
  const left = x.budget - x.fixed
  if (x.history > left) return 'unavailable'
  return x.avatar <= left ? 'full' : 'basic'
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Overlapping reads",
    {
      "fixed": 60,
      "history": 100,
      "avatar": 90,
      "budget": 180
    },
    "full"
  ],
  [
    "Slow avatar",
    {
      "fixed": 60,
      "history": 90,
      "avatar": 180,
      "budget": 180
    },
    "basic"
  ],
  [
    "Required read late",
    {
      "fixed": 60,
      "history": 121,
      "avatar": 5,
      "budget": 180
    },
    "unavailable"
  ],
  [
    "Exact deadline",
    {
      "fixed": 60,
      "history": 120,
      "avatar": 120,
      "budget": 180
    },
    "full"
  ],
  [
    "No time left",
    {
      "fixed": 200,
      "history": 1,
      "avatar": 0,
      "budget": 170
    },
    "unavailable"
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
