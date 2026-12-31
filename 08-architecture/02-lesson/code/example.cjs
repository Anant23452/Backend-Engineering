function handle(x) {
  if (x.from === x.to) return true
  if (x.surface !== 'public') return false
  return (x.from === 'chat' && x.to === 'connections') ||
    (x.from === 'notifications' && x.to === 'chat')
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Reverse dependency",
    {
      "from": "connections",
      "to": "chat",
      "surface": "public"
    },
    false
  ],
  [
    "Approved query",
    {
      "from": "chat",
      "to": "connections",
      "surface": "public"
    },
    true
  ],
  [
    "Private table",
    {
      "from": "chat",
      "to": "connections",
      "surface": "internal"
    },
    false
  ],
  [
    "Same module",
    {
      "from": "chat",
      "to": "chat",
      "surface": "internal"
    },
    true
  ],
  [
    "Delivery contract",
    {
      "from": "notifications",
      "to": "chat",
      "surface": "public"
    },
    true
  ],
  [
    "Shortcut",
    {
      "from": "notifications",
      "to": "connections",
      "surface": "public"
    },
    false
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
