function handle(x) {
  if (x.revoked !== false) return 'login'
  const end = Math.min(x.absoluteEnd, x.idleEnd)
  return x.now < end ? 'active' : 'login'
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Absolute limit",
    {
      "now": 60,
      "idleEnd": 70,
      "absoluteEnd": 60,
      "revoked": false
    },
    "login"
  ],
  [
    "Recently active",
    {
      "now": 25,
      "idleEnd": 29,
      "absoluteEnd": 90,
      "revoked": false
    },
    "active"
  ],
  [
    "Idle boundary",
    {
      "now": 30,
      "idleEnd": 30,
      "absoluteEnd": 65,
      "revoked": false
    },
    "login"
  ],
  [
    "Logged out",
    {
      "now": 5,
      "idleEnd": 30,
      "absoluteEnd": 65,
      "revoked": true
    },
    "login"
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
