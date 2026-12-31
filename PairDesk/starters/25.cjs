module.exports = function handle(x) {
  return x.viewer ? 200 : 401
}
