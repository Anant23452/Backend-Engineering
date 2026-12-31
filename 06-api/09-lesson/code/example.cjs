function handle(x) {
  if (!x || typeof x !== 'object' || Array.isArray(x)) return 422
  if (Object.keys(x).length !== 1 || typeof x.body !== 'string') return 422
  const size = [...x.body.trim()].length
  return size >= 1 && size <= 5 ? 200 : 422
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Whitespace",
    {
      "body": "   "
    },
    422
  ],
  [
    "Trim",
    {
      "body": "  Hi!  "
    },
    200
  ],
  [
    "Extra identity",
    {
      "body": "Hi",
      "sender": 9
    },
    422
  ],
  [
    "Five emoji",
    {
      "body": "🌱🌱🌱🌱🌱"
    },
    200
  ],
  [
    "Too long",
    {
      "body": "Planet"
    },
    422
  ],
  [
    "Null",
    null,
    422
  ],
  [
    "Unexpected type",
    {
      "body": 17
    },
    422
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
