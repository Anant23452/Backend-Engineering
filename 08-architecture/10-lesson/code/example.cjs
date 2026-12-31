function handle(x) {
  let state = 'none'
  let version = 0
  for (const e of x.events) {
    if (e.v !== version + 1) return 'invalid'
    if (state === 'none' && e.type === 'opened') state = 'pending'
    else if (state === 'pending' && ['accepted','declined'].includes(e.type)) state = e.type
    else return 'invalid'
    version = e.v
  }
  return state
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Two decisions",
    {
      "events": [
        {
          "v": 1,
          "type": "opened"
        },
        {
          "v": 2,
          "type": "accepted"
        },
        {
          "v": 3,
          "type": "declined"
        }
      ]
    },
    "invalid"
  ],
  [
    "New invitation",
    {
      "events": [
        {
          "v": 1,
          "type": "opened"
        }
      ]
    },
    "pending"
  ],
  [
    "Acceptance",
    {
      "events": [
        {
          "v": 1,
          "type": "opened"
        },
        {
          "v": 2,
          "type": "accepted"
        }
      ]
    },
    "accepted"
  ],
  [
    "Gap",
    {
      "events": [
        {
          "v": 1,
          "type": "opened"
        },
        {
          "v": 3,
          "type": "declined"
        }
      ]
    },
    "invalid"
  ],
  [
    "Duplicate version",
    {
      "events": [
        {
          "v": 1,
          "type": "opened"
        },
        {
          "v": 1,
          "type": "opened"
        }
      ]
    },
    "invalid"
  ],
  [
    "Unknown event",
    {
      "events": [
        {
          "v": 1,
          "type": "other"
        }
      ]
    },
    "invalid"
  ],
  [
    "No history",
    {
      "events": []
    },
    "none"
  ],
  [
    "Decline",
    {
      "events": [
        {
          "v": 1,
          "type": "opened"
        },
        {
          "v": 2,
          "type": "declined"
        }
      ]
    },
    "declined"
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
