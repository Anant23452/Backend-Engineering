function handle(x) {
  const known = new Set(x.seen)
  const jobs = []
  for (const id of x.incoming) {
    if (known.has(id)) continue
    known.add(id)
    jobs.push(id)
  }
  return jobs
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Twice in one batch",
    {
      "seen": [],
      "incoming": [
        "E41",
        "E41"
      ]
    },
    [
      "E41"
    ]
  ],
  [
    "Prior receipt",
    {
      "seen": [
        "E39"
      ],
      "incoming": [
        "E39",
        "E40"
      ]
    },
    [
      "E40"
    ]
  ],
  [
    "Order matters",
    {
      "seen": [
        "E3"
      ],
      "incoming": [
        "E8",
        "E3",
        "E2",
        "E8",
        "E4"
      ]
    },
    [
      "E8",
      "E2",
      "E4"
    ]
  ],
  [
    "Empty poll",
    {
      "seen": [
        "E7"
      ],
      "incoming": []
    },
    []
  ],
  [
    "All repeated",
    {
      "seen": [
        "E9"
      ],
      "incoming": [
        "E9",
        "E9"
      ]
    },
    []
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
