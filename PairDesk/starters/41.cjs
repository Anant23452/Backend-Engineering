module.exports = function handle(x) {
  return x.fixed + x.history + x.avatar <= x.budget ? 'full' : 'unavailable'
}
