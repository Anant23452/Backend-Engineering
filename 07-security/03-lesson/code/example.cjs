function handle(x) {
  if (x.disabled) return 'login'
  if (x.valid) return 'use'
  if (!x.grant) return 'login'
  return x.inFlight ? 'wait' : 'renew'
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Concurrent tabs",
    {
      "disabled": false,
      "valid": false,
      "grant": true,
      "inFlight": true
    },
    "wait"
  ],
  [
    "Session disabled",
    {
      "disabled": true,
      "valid": true,
      "grant": true,
      "inFlight": false
    },
    "login"
  ],
  [
    "First renewal",
    {
      "disabled": false,
      "valid": false,
      "grant": true,
      "inFlight": false
    },
    "renew"
  ],
  [
    "No grant",
    {
      "disabled": false,
      "valid": false,
      "grant": false,
      "inFlight": false
    },
    "login"
  ],
  [
    "Still usable",
    {
      "disabled": false,
      "valid": true,
      "grant": false,
      "inFlight": false
    },
    "use"
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
