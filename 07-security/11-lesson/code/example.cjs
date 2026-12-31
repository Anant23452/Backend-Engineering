function handle(x) {
  return x.denied === false && x.actor === 'mailer' &&
    x.action === 'send' && x.resource === 'chat-notices' &&
    ['staging','prod'].includes(x.environment) && x.target === x.environment
}
const assert = require('node:assert/strict')
const cases = [
  [
    "Other environment",
    {
      "actor": "mailer",
      "action": "send",
      "resource": "chat-notices",
      "environment": "staging",
      "target": "prod",
      "denied": false
    },
    false
  ],
  [
    "Allowed delivery",
    {
      "actor": "mailer",
      "action": "send",
      "resource": "chat-notices",
      "environment": "prod",
      "target": "prod",
      "denied": false
    },
    true
  ],
  [
    "Organization denial",
    {
      "actor": "mailer",
      "action": "send",
      "resource": "chat-notices",
      "environment": "prod",
      "target": "prod",
      "denied": true
    },
    false
  ],
  [
    "Different action",
    {
      "actor": "mailer",
      "action": "manage",
      "resource": "chat-notices",
      "environment": "prod",
      "target": "prod",
      "denied": false
    },
    false
  ],
  [
    "Other worker",
    {
      "actor": "inbox",
      "action": "send",
      "resource": "chat-notices",
      "environment": "staging",
      "target": "staging",
      "denied": false
    },
    false
  ],
  [
    "Different resource",
    {
      "actor": "mailer",
      "action": "send",
      "resource": "billing",
      "environment": "prod",
      "target": "prod",
      "denied": false
    },
    false
  ]
]
for (const [label, input, expected] of cases) {
  assert.deepEqual(handle(input), expected, label)
  console.log('PASS', label)
}
