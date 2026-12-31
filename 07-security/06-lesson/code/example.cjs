function handle(x) {
  switch (x.purpose) {
    case 'password': return 'password-hash'
    case 'private-export': return 'authenticated-encryption'
    case 'release': return 'signature'
    case 'internal-event': return 'mac'
    default: return 'reject'
  }
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Private archive",
    {
      "purpose": "private-export"
    },
    "authenticated-encryption"
  ],
  [
    "Sign-in",
    {
      "purpose": "password"
    },
    "password-hash"
  ],
  [
    "Public release",
    {
      "purpose": "release"
    },
    "signature"
  ],
  [
    "Shared event",
    {
      "purpose": "internal-event"
    },
    "mac"
  ],
  [
    "Unclassified",
    {
      "purpose": "unknown"
    },
    "reject"
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
