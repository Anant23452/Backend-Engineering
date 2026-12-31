function handle(x) {
  if (!Number.isSafeInteger(x.viewer) || x.viewer <= 0) return 401
  return x.members.includes(x.viewer) ? 200 : 403
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Former member",
    {
      "viewer": 3,
      "members": [
        1,
        2
      ],
      "claimedUser": 1
    },
    403
  ],
  [
    "No session",
    {
      "viewer": null,
      "members": [
        1,
        2
      ],
      "claimedUser": 1
    },
    401
  ],
  [
    "Active member",
    {
      "viewer": 1,
      "members": [
        1,
        2
      ],
      "claimedUser": 3
    },
    200
  ],
  [
    "Room archived",
    {
      "viewer": 2,
      "members": []
    },
    403
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
