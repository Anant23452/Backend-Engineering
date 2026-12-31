function handle(x) {
  if (!Number.isSafeInteger(x.room) || x.room < 1) return null
  if (!['help', 'review'].includes(x.tag)) return null
  if (!Number.isInteger(x.limit) || x.limit < 1 || x.limit > 30) return null
  return {room:x.room, tag:x.tag, limit:x.limit}
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Structured tag",
    {
      "room": 7,
      "tag": [
        "review"
      ],
      "limit": 5
    },
    null
  ],
  [
    "First page",
    {
      "room": 7,
      "tag": "help",
      "limit": 1
    },
    {
      "room": 7,
      "tag": "help",
      "limit": 1
    }
  ],
  [
    "Discard UI fields",
    {
      "room": 7,
      "tag": "review",
      "limit": 30,
      "theme": "blue"
    },
    {
      "room": 7,
      "tag": "review",
      "limit": 30
    }
  ],
  [
    "Oversized page",
    {
      "room": 7,
      "tag": "help",
      "limit": 31
    },
    null
  ],
  [
    "Wrong identifier type",
    {
      "room": "7",
      "tag": "help",
      "limit": 8
    },
    null
  ],
  [
    "Missing limit",
    {
      "room": 7,
      "tag": "review"
    },
    null
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
