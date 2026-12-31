module.exports = function handle(x) {
  const left = x.budget - x.elapsed - x.reserve
  return Math.max(0, Math.min(left, x.cap))
}
