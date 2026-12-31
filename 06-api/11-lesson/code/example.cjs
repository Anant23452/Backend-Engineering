function handle(x) {
  if (!x.verified) return 'reject'
  if (x.seen.includes(x.eventId)) return 'duplicate'
  if (!x.paid || x.orders.includes(x.orderId)) return 'skip'
  return 'credit'
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Lost acknowledgement",
    {
      "verified": true,
      "eventId": "E1",
      "orderId": "O1",
      "paid": true,
      "seen": [
        "E1"
      ],
      "orders": [
        "O1"
      ]
    },
    "duplicate"
  ],
  [
    "New event, same order",
    {
      "verified": true,
      "eventId": "E2",
      "orderId": "O1",
      "paid": true,
      "seen": [
        "E1"
      ],
      "orders": [
        "O1"
      ]
    },
    "skip"
  ],
  [
    "Rejected",
    {
      "verified": false,
      "eventId": "E1",
      "orderId": "O1",
      "paid": true,
      "seen": [
        "E1"
      ],
      "orders": []
    },
    "reject"
  ],
  [
    "First payment",
    {
      "verified": true,
      "eventId": "E1",
      "orderId": "O1",
      "paid": true,
      "seen": [],
      "orders": []
    },
    "credit"
  ],
  [
    "Pending",
    {
      "verified": true,
      "eventId": "E3",
      "orderId": "O2",
      "paid": false,
      "seen": [],
      "orders": []
    },
    "skip"
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
