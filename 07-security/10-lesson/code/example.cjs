function handle(x) {
  if (x.member !== true || x.sameRoom !== true) return 'hidden'
  if (!['cards','images'].includes(x.provider)) return 'blocked'
  if (x.egressOK !== true || x.redirected !== false) return 'blocked'
  return 'preview'
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Different room",
    {
      "member": true,
      "sameRoom": false,
      "provider": "images",
      "egressOK": true,
      "redirected": false
    },
    "hidden"
  ],
  [
    "Authorized image",
    {
      "member": true,
      "sameRoom": true,
      "provider": "images",
      "egressOK": true,
      "redirected": false
    },
    "preview"
  ],
  [
    "Unlisted integration",
    {
      "member": true,
      "sameRoom": true,
      "provider": "legacy",
      "egressOK": true,
      "redirected": false
    },
    "blocked"
  ],
  [
    "Destination changed",
    {
      "member": true,
      "sameRoom": true,
      "provider": "cards",
      "egressOK": true,
      "redirected": true
    },
    "blocked"
  ],
  [
    "Missing network policy",
    {
      "member": true,
      "sameRoom": true,
      "provider": "cards",
      "redirected": false
    },
    "blocked"
  ],
  [
    "Former member",
    {
      "member": false,
      "sameRoom": true
    },
    "hidden"
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
