function handle(x) {
  if (x.trusted !== true || x.nameOK !== true || x.validNow !== true) return 'block'
  if (!Number.isInteger(x.daysLeft) || x.daysLeft < 0) return 'block'
  return x.daysLeft <= 14 ? 'renew' : 'ready'
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Wrong service name",
    {
      "trusted": true,
      "nameOK": false,
      "validNow": true,
      "daysLeft": 60
    },
    "block"
  ],
  [
    "Healthy",
    {
      "trusted": true,
      "nameOK": true,
      "validNow": true,
      "daysLeft": 45
    },
    "ready"
  ],
  [
    "Warning boundary",
    {
      "trusted": true,
      "nameOK": true,
      "validNow": true,
      "daysLeft": 14
    },
    "renew"
  ],
  [
    "No trust path",
    {
      "trusted": false,
      "nameOK": true,
      "validNow": true,
      "daysLeft": 17
    },
    "block"
  ],
  [
    "Outside validity",
    {
      "trusted": true,
      "nameOK": true,
      "validNow": false,
      "daysLeft": 0
    },
    "block"
  ],
  [
    "No expiry metric",
    {
      "trusted": true,
      "nameOK": true,
      "validNow": true
    },
    "block"
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
