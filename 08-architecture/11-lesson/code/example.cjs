function handle(x) {
  if (x.v2Ready === true && x.bucket < x.percent) return 'v2'
  return x.v1Ready === true ? 'v1' : 'unavailable'
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Boundary bucket",
    {
      "bucket": 10,
      "percent": 10,
      "v2Ready": true,
      "v1Ready": true
    },
    "v1"
  ],
  [
    "Inside canary",
    {
      "bucket": 9,
      "percent": 10,
      "v2Ready": true,
      "v1Ready": true
    },
    "v2"
  ],
  [
    "Canary unhealthy",
    {
      "bucket": 1,
      "percent": 10,
      "v2Ready": false,
      "v1Ready": true
    },
    "v1"
  ],
  [
    "Stable unhealthy",
    {
      "bucket": 50,
      "percent": 10,
      "v2Ready": true,
      "v1Ready": false
    },
    "unavailable"
  ],
  [
    "Rollback",
    {
      "bucket": 0,
      "percent": 0,
      "v2Ready": true,
      "v1Ready": true
    },
    "v1"
  ],
  [
    "Full rollout",
    {
      "bucket": 99,
      "percent": 100,
      "v2Ready": true,
      "v1Ready": true
    },
    "v2"
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
