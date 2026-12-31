function handle(x) {
  const names = new Map(x.rows.map(r => [r.id, r.name]))
  return x.ids.map(id => names.get(id) ?? null)
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Out of order",
    {
      "ids": [
        7,
        3,
        7
      ],
      "rows": [
        {
          "id": 3,
          "name": "Bob"
        },
        {
          "id": 7,
          "name": "Alice"
        }
      ]
    },
    [
      "Alice",
      "Bob",
      "Alice"
    ]
  ],
  [
    "Hidden profile",
    {
      "ids": [
        1,
        9
      ],
      "rows": [
        {
          "id": 1,
          "name": "Kai"
        }
      ]
    },
    [
      "Kai",
      null
    ]
  ],
  [
    "Empty page",
    {
      "ids": [],
      "rows": []
    },
    []
  ],
  [
    "Extra row",
    {
      "ids": [
        2
      ],
      "rows": [
        {
          "id": 5,
          "name": "Dee"
        },
        {
          "id": 2,
          "name": "Sam"
        }
      ]
    },
    [
      "Sam"
    ]
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
