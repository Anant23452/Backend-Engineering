function handle(x) {
  if (x.used !== false || !x.expected || x.state !== x.expected) return 'reject'
  if (x.verified !== true || x.nonceOK !== true) return 'reject'
  return 'establish'
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Different tab",
    {
      "state": "B",
      "expected": "A",
      "used": false,
      "verified": true,
      "nonceOK": true
    },
    "reject"
  ],
  [
    "Correct response",
    {
      "state": "A",
      "expected": "A",
      "used": false,
      "verified": true,
      "nonceOK": true
    },
    "establish"
  ],
  [
    "Consumed",
    {
      "state": "A",
      "expected": "A",
      "used": true,
      "verified": true,
      "nonceOK": true
    },
    "reject"
  ],
  [
    "Wrong nonce",
    {
      "state": "A",
      "expected": "A",
      "used": false,
      "verified": true,
      "nonceOK": false
    },
    "reject"
  ],
  [
    "Unverified",
    {
      "state": "A",
      "expected": "A",
      "used": false,
      "verified": false,
      "nonceOK": true
    },
    "reject"
  ],
  [
    "Missing state",
    {
      "expected": "",
      "state": "",
      "used": false,
      "verified": true,
      "nonceOK": true
    },
    "reject"
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
