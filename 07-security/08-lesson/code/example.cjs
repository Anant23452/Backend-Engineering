function handle(x) {
  if (x.sessionOK !== true) return 401
  if (x.origin !== 'https://app.example.test' || x.csrfOK !== true) return 403
  return x.member === true ? 204 : 403
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Missing intent proof",
    {
      "sessionOK": true,
      "origin": "https://app.example.test",
      "member": true
    },
    403
  ],
  [
    "Approved update",
    {
      "sessionOK": true,
      "origin": "https://app.example.test",
      "member": true,
      "csrfOK": true
    },
    204
  ],
  [
    "Different app",
    {
      "sessionOK": true,
      "origin": "https://preview.example.test",
      "csrfOK": true,
      "member": true
    },
    403
  ],
  [
    "Logged out",
    {
      "sessionOK": false
    },
    401
  ],
  [
    "Removed member",
    {
      "sessionOK": true,
      "origin": "https://app.example.test",
      "csrfOK": true,
      "member": false
    },
    403
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
