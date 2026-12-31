module.exports = function handle(x) {
  if (x.actor !== x.recipient) return 'forbidden'
  if (x.state !== 'pending') return 'closed'
  if (x.expected !== x.version) return 'conflict'
  if (x.action === 'accept') return 'accepted'
  if (x.action === 'decline') return 'declined'
  return 'invalid'
}
