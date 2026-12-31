function handle(x) {
  if (x.actor !== x.recipient) return 'forbidden'
  if (x.state !== 'pending') return 'closed'
  if (x.expected !== x.version) return 'conflict'
  if (x.action === 'accept') return 'accepted'
  if (x.action === 'decline') return 'declined'
  return 'invalid'
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Sender responds",
    {
      "actor": 1,
      "recipient": 2,
      "state": "pending",
      "expected": 3,
      "version": 3,
      "action": "accept"
    },
    "forbidden"
  ],
  [
    "Recipient accepts",
    {
      "actor": 2,
      "recipient": 2,
      "state": "pending",
      "expected": 3,
      "version": 3,
      "action": "accept"
    },
    "accepted"
  ],
  [
    "Older tab",
    {
      "actor": 2,
      "recipient": 2,
      "state": "pending",
      "expected": 2,
      "version": 3,
      "action": "decline"
    },
    "conflict"
  ],
  [
    "Already decided",
    {
      "actor": 2,
      "recipient": 2,
      "state": "accepted",
      "expected": 3,
      "version": 4,
      "action": "decline"
    },
    "closed"
  ],
  [
    "Recipient declines",
    {
      "actor": 2,
      "recipient": 2,
      "state": "pending",
      "expected": 5,
      "version": 5,
      "action": "decline"
    },
    "declined"
  ],
  [
    "Unsupported action",
    {
      "actor": 2,
      "recipient": 2,
      "state": "pending",
      "expected": 3,
      "version": 3,
      "action": "mute"
    },
    "invalid"
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
