function handle(x) {
  const keep = result => ({applied:x.applied, preview:x.preview, result})
  if (x.seq <= x.applied) return keep('duplicate')
  if (x.seq !== x.applied + 1) return keep('gap')
  return {applied:x.seq, preview:x.text, result:'updated'}
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Delayed event",
    {
      "applied": 42,
      "preview": "New",
      "seq": 41,
      "text": "Old"
    },
    {
      "applied": 42,
      "preview": "New",
      "result": "duplicate"
    }
  ],
  [
    "Missing 42",
    {
      "applied": 41,
      "preview": "A",
      "seq": 43,
      "text": "C"
    },
    {
      "applied": 41,
      "preview": "A",
      "result": "gap"
    }
  ],
  [
    "Next event",
    {
      "applied": 41,
      "preview": "A",
      "seq": 42,
      "text": "B"
    },
    {
      "applied": 42,
      "preview": "B",
      "result": "updated"
    }
  ],
  [
    "Repeated event",
    {
      "applied": 42,
      "preview": "B",
      "seq": 42,
      "text": "B"
    },
    {
      "applied": 42,
      "preview": "B",
      "result": "duplicate"
    }
  ],
  [
    "First message",
    {
      "applied": 0,
      "preview": "",
      "seq": 1,
      "text": "Hi"
    },
    {
      "applied": 1,
      "preview": "Hi",
      "result": "updated"
    }
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
