function handle(x) {
  if (!/^\/rooms\/[1-9][0-9]*\/messages$/.test(x.path)) return 404
  if (!['GET','POST'].includes(x.method)) return 405
  if (!x.signedIn) return 401
  return x.credits > 0 ? 200 : 429
}
const assert = require('node:assert/strict')
const cases = [
  [
    "No quota",
    {
      "method": "GET",
      "path": "/rooms/7/messages",
      "signedIn": true,
      "credits": 0
    },
    429
  ],
  [
    "Valid",
    {
      "method": "POST",
      "path": "/rooms/12/messages",
      "signedIn": true,
      "credits": 1
    },
    200
  ],
  [
    "No identity",
    {
      "method": "GET",
      "path": "/rooms/7/messages",
      "signedIn": false,
      "credits": 5
    },
    401
  ],
  [
    "Wrong route",
    {
      "method": "GET",
      "path": "/rooms/7/messages/extra",
      "signedIn": true,
      "credits": 1
    },
    404
  ],
  [
    "Wrong method",
    {
      "method": "PUT",
      "path": "/rooms/7/messages",
      "signedIn": true,
      "credits": 5
    },
    405
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
