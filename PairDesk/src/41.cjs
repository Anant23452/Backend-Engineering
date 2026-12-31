module.exports = function handle(x) {
  const left = x.budget - x.fixed
  if (x.history > left) return 'unavailable'
  return x.avatar <= left ? 'full' : 'basic'
}
