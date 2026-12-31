function handle(x) {
  if (!['sql','doc'].includes(x.source)) return null
  const messages = x.rows.map(row => x.source === 'sql'
    ? {id: row.id, body: row.body}
    : {id: row.seq, body: row.text})
  return messages.sort((a,b) => a.id - b.id)
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Document shape",
    {
      "source": "doc",
      "rows": [
        {
          "seq": 2,
          "text": "Ready",
          "internal": 9
        }
      ]
    },
    [
      {
        "id": 2,
        "body": "Ready"
      }
    ]
  ],
  [
    "Numeric ordering",
    {
      "source": "sql",
      "rows": [
        {
          "id": 10,
          "body": "B"
        },
        {
          "id": 2,
          "body": "A"
        }
      ]
    },
    [
      {
        "id": 2,
        "body": "A"
      },
      {
        "id": 10,
        "body": "B"
      }
    ]
  ],
  [
    "No internal fields",
    {
      "source": "sql",
      "rows": [
        {
          "id": 7,
          "body": "Hi",
          "tenant": 3
        }
      ]
    },
    [
      {
        "id": 7,
        "body": "Hi"
      }
    ]
  ],
  [
    "Empty room",
    {
      "source": "doc",
      "rows": []
    },
    []
  ],
  [
    "Unsupported source",
    {
      "source": "cache",
      "rows": []
    },
    null
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
