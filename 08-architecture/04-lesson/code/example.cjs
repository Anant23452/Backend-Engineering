function handle(x) {
  const pool = x.nodes.filter(n => n.ready === true && n.draining === false)
  if (!pool.length) return null
  return pool[x.turn % pool.length].id
}
const assert = require('node:assert/strict')
const cases = [
  [
    "A is draining",
    {
      "turn": 0,
      "nodes": [
        {
          "id": "A",
          "ready": true,
          "draining": true
        },
        {
          "id": "B",
          "ready": true,
          "draining": false
        }
      ]
    },
    "B"
  ],
  [
    "Replica starting",
    {
      "turn": 0,
      "nodes": [
        {
          "id": "C",
          "ready": false,
          "draining": false
        }
      ]
    },
    null
  ],
  [
    "Wrap on eligible nodes",
    {
      "turn": 3,
      "nodes": [
        {
          "id": "A",
          "ready": true,
          "draining": false
        },
        {
          "id": "B",
          "ready": false,
          "draining": false
        },
        {
          "id": "C",
          "ready": true,
          "draining": false
        }
      ]
    },
    "C"
  ],
  [
    "Missing signal",
    {
      "turn": 2,
      "nodes": [
        {
          "id": "D",
          "ready": true
        }
      ]
    },
    null
  ],
  [
    "Empty registry",
    {
      "turn": 0,
      "nodes": []
    },
    null
  ],
  [
    "First healthy",
    {
      "turn": 0,
      "nodes": [
        {
          "id": "P",
          "ready": true,
          "draining": false
        }
      ]
    },
    "P"
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
