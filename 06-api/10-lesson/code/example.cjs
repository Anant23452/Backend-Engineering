function handle(x) {
  const id = v => Number.isSafeInteger(v) && v > 0
  return Array.isArray(x?.items) && (x.next === null || id(x.next)) &&
    x.items.every(m => id(m?.id) && typeof m.body === 'string')
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Missing cursor",
    {
      "items": []
    },
    false
  ],
  [
    "Last page",
    {
      "items": [
        {
          "id": 41,
          "body": "Apple"
        }
      ],
      "next": null
    },
    true
  ],
  [
    "String ID",
    {
      "items": [
        {
          "id": "41",
          "body": "Hi"
        }
      ],
      "next": 41
    },
    false
  ],
  [
    "Additive field",
    {
      "items": [],
      "next": 42,
      "info": "more"
    },
    true
  ],
  [
    "Null entry",
    {
      "items": [
        null
      ],
      "next": 3
    },
    false
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
