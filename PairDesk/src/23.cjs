module.exports = function handle(x) {
  if (!x.verified) return 'reject'
  if (x.seen.includes(x.eventId)) return 'duplicate'
  if (!x.paid || x.orders.includes(x.orderId)) return 'skip'
  return 'credit'
}
