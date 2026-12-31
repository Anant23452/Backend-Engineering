function handle(x) {
  const ids = new Set([...x.seen, ...x.history, ...x.live])
  return [...ids].sort((a,b) => a-b)
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Reconnect",
    {
      "seen": [
        40
      ],
      "history": [
        41,
        42
      ],
      "live": [
        42,
        43
      ]
    },
    [
      40,
      41,
      42,
      43
    ]
  ],
  [
    "Numeric order",
    {
      "seen": [
        9
      ],
      "history": [
        11,
        10
      ],
      "live": [
        9
      ]
    },
    [
      9,
      10,
      11
    ]
  ],
  [
    "Quiet room",
    {
      "seen": [],
      "history": [],
      "live": []
    },
    []
  ],
  [
    "Delayed echo",
    {
      "seen": [
        44,
        45
      ],
      "history": [],
      "live": [
        44,
        44
      ]
    },
    [
      44,
      45
    ]
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
