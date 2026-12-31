module.exports = function handle(x) {
  return x.bucket <= x.percent ? 'v2' : 'v1'
}
