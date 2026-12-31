function handle(x) {
  const {first, again, rows, events} = x
  return first.status === 201 && again.status === 200 &&
    Number.isSafeInteger(first.id) && first.id > 0 &&
    first.id === again.id && rows === 1 && events === 1
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Duplicate event",
    {
      "first": {
        "status": 201,
        "id": 44
      },
      "again": {
        "status": 200,
        "id": 44
      },
      "rows": 1,
      "events": 2
    },
    false
  ],
  [
    "Correct replay",
    {
      "first": {
        "status": 201,
        "id": 44
      },
      "again": {
        "status": 200,
        "id": 44
      },
      "rows": 1,
      "events": 1
    },
    true
  ],
  [
    "Changed identity",
    {
      "first": {
        "status": 201,
        "id": 44
      },
      "again": {
        "status": 200,
        "id": 45
      },
      "rows": 1,
      "events": 1
    },
    false
  ],
  [
    "Duplicate write",
    {
      "first": {
        "status": 201,
        "id": 44
      },
      "again": {
        "status": 200,
        "id": 44
      },
      "rows": 2,
      "events": 1
    },
    false
  ],
  [
    "Wrong status",
    {
      "first": {
        "status": 201,
        "id": 44
      },
      "again": {
        "status": 201,
        "id": 44
      },
      "rows": 1,
      "events": 1
    },
    false
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
