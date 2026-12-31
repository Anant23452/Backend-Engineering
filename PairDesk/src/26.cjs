module.exports = function handle(x) {
  if (x.revoked !== false) return 'login'
  const end = Math.min(x.absoluteEnd, x.idleEnd)
  return x.now < end ? 'active' : 'login'
}
