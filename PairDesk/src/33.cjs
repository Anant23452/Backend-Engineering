module.exports = function handle(x) {
  if (!Number.isSafeInteger(x.room) || x.room < 1) return null
  if (!['help', 'review'].includes(x.tag)) return null
  if (!Number.isInteger(x.limit) || x.limit < 1 || x.limit > 30) return null
  return {room:x.room, tag:x.tag, limit:x.limit}
}
