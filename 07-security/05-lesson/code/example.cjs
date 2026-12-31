function handle(x) {
  return x.role === 'reviewer' && x.suspended === false &&
    typeof x.actorOrg === 'string' && x.actorOrg.length > 0 &&
    x.actorOrg === x.roomOrg && x.assigned === true
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Different organization",
    {
      "role": "reviewer",
      "actorOrg": "A",
      "roomOrg": "B",
      "assigned": true,
      "suspended": false
    },
    false
  ],
  [
    "Assigned here",
    {
      "role": "reviewer",
      "actorOrg": "A",
      "roomOrg": "A",
      "assigned": true,
      "suspended": false
    },
    true
  ],
  [
    "Suspended",
    {
      "role": "reviewer",
      "actorOrg": "A",
      "roomOrg": "A",
      "assigned": true,
      "suspended": true
    },
    false
  ],
  [
    "Unassigned",
    {
      "role": "reviewer",
      "actorOrg": "A",
      "roomOrg": "A",
      "assigned": false,
      "suspended": false
    },
    false
  ],
  [
    "Missing organization",
    {
      "role": "reviewer",
      "assigned": true,
      "suspended": false
    },
    false
  ],
  [
    "Wrong role",
    {
      "role": "member",
      "actorOrg": "A",
      "roomOrg": "A",
      "assigned": true,
      "suspended": false
    },
    false
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
