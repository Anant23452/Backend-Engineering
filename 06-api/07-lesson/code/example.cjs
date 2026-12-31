function handle(x) {
  const {id,body} = x.row
  if (x.v === 1) return {id, text:body}
  if (x.v === 2) return {id, content:body}
  return {error:'unsupported'}
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Legacy app",
    {
      "v": 1,
      "row": {
        "id": 41,
        "body": "Hi",
        "internal": "draft"
      }
    },
    {
      "id": 41,
      "text": "Hi"
    }
  ],
  [
    "Current app",
    {
      "v": 2,
      "row": {
        "id": 41,
        "body": "Hi"
      }
    },
    {
      "id": 41,
      "content": "Hi"
    }
  ],
  [
    "Unknown",
    {
      "v": 3,
      "row": {
        "id": 41,
        "body": "Hi"
      }
    },
    {
      "error": "unsupported"
    }
  ],
  [
    "Empty body",
    {
      "v": 1,
      "row": {
        "id": 42,
        "body": ""
      }
    },
    {
      "id": 42,
      "text": ""
    }
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
