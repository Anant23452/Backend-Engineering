module.exports = function handle(x) {
  if (x.v2Ready === true && x.bucket < x.percent) return 'v2'
  return x.v1Ready === true ? 'v1' : 'unavailable'
}
