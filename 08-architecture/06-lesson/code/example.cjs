function handle(x) {
  if (x.member !== true) return 'forbidden'
  if (typeof x.body !== 'string') return 'invalid'
  const body = x.body.trim()
  if (body.length < 1 || body.length > 80) return 'invalid'
  return x.duplicate === true ? 'existing' : 'create'
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Removed sender",
    {
      "member": false,
      "body": "Hello",
      "duplicate": true
    },
    "forbidden"
  ],
  [
    "Only spaces",
    {
      "member": true,
      "body": "   ",
      "duplicate": false
    },
    "invalid"
  ],
  [
    "Saved earlier",
    {
      "member": true,
      "body": "Hello",
      "duplicate": true
    },
    "existing"
  ],
  [
    "New message",
    {
      "member": true,
      "body": " Hi ",
      "duplicate": false
    },
    "create"
  ],
  [
    "Wrong type",
    {
      "member": true,
      "body": 11,
      "duplicate": false
    },
    "invalid"
  ],
  [
    "Over limit",
    {
      "member": true,
      "body": "123456789012345678901234567890123456789012345678901234567890123456789012345678901",
      "duplicate": false
    },
    "invalid"
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
