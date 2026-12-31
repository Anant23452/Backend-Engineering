function handle(x) {
  const left = x.budget - x.elapsed - x.reserve
  return Math.max(0, Math.min(left, x.cap))
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Slow gateway",
    {
      "budget": 300,
      "elapsed": 180,
      "reserve": 40,
      "cap": 250
    },
    80
  ],
  [
    "Exhausted",
    {
      "budget": 100,
      "elapsed": 95,
      "reserve": 10,
      "cap": 80
    },
    0
  ],
  [
    "Local cap",
    {
      "budget": 1000,
      "elapsed": 20,
      "reserve": 30,
      "cap": 120
    },
    120
  ],
  [
    "Exact boundary",
    {
      "budget": 100,
      "elapsed": 80,
      "reserve": 20,
      "cap": 100
    },
    0
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
