function handle(x) {
  if (x.allowed !== true) return 'forbidden'
  return x.committed === true ? 'saved' : 'pending'
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Early socket event",
    {
      "allowed": true,
      "committed": false,
      "pushed": true
    },
    "pending"
  ],
  [
    "Offline recipient",
    {
      "allowed": true,
      "committed": true,
      "pushed": false
    },
    "saved"
  ],
  [
    "Removed member",
    {
      "allowed": false,
      "committed": false,
      "pushed": false
    },
    "forbidden"
  ],
  [
    "Normal send",
    {
      "allowed": true,
      "committed": true,
      "pushed": true
    },
    "saved"
  ],
  [
    "Still writing",
    {
      "allowed": true,
      "committed": false,
      "pushed": false
    },
    "pending"
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
