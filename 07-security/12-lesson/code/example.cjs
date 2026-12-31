function handle(x) {
  if (x.signedIn !== true) return 401
  if (x.canExport !== true) return 403
  if (x.sameRoom !== true) return 404
  if (x.format !== 'summary') return 400
  if (x.quotaOK !== true) return 429
  return 202
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Read only",
    {
      "signedIn": true,
      "canExport": false,
      "sameRoom": true,
      "format": "summary",
      "quotaOK": true
    },
    403
  ],
  [
    "Signed out",
    {
      "signedIn": false
    },
    401
  ],
  [
    "Wrong room",
    {
      "signedIn": true,
      "canExport": true,
      "sameRoom": false,
      "format": "summary",
      "quotaOK": true
    },
    404
  ],
  [
    "Unknown format",
    {
      "signedIn": true,
      "canExport": true,
      "sameRoom": true,
      "format": "full",
      "quotaOK": true
    },
    400
  ],
  [
    "Budget exhausted",
    {
      "signedIn": true,
      "canExport": true,
      "sameRoom": true,
      "format": "summary",
      "quotaOK": false
    },
    429
  ],
  [
    "Accepted",
    {
      "signedIn": true,
      "canExport": true,
      "sameRoom": true,
      "format": "summary",
      "quotaOK": true
    },
    202
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
