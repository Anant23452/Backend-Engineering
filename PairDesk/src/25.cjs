module.exports = function handle(x) {
  if (!Number.isSafeInteger(x.viewer) || x.viewer <= 0) return 401
  return x.members.includes(x.viewer) ? 200 : 403
}
